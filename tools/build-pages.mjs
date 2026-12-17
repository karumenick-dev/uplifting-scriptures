// Writes verses/*/index.html, verses/index.html, sitemap.xml and robots.txt from db.json.
// Run `npm run build` after changing db.json, then upload the result.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITE = 'https://upliftingscriptures.com';
const root = new URL('../', import.meta.url);
const { verses } = JSON.parse(readFileSync(new URL('db.json', root)));

// season label: [slug, search phrase, introduction, suggestion for reading]
const SEASONS = {
    'Fear & Anxiety': ['fear-and-anxiety', 'Fear and Anxiety', 'When worry keeps your mind busy, these passages turn your attention to God, who is near and able to help.', 'Choose one verse, read it slowly twice, and name the worry you want to bring to God.'],
    'Difficulty': ['difficult-times', 'Difficult Times', 'For the days when a problem feels bigger than you, these passages speak of God as a refuge and helper.', 'Write down one verse and keep it where you will see it while you face the problem.'],
    'Weariness': ['weariness', 'When You Are Tired and Weary', 'When you have been carrying a lot for a long time, these passages speak of rest and renewed strength.', 'You do not need to read them all. Pick one, pause, and rest with it for a few minutes.'],
    'Hopelessness': ['hope', 'Hope', 'When it is hard to see a way forward, these passages point to the God of hope and His faithfulness.', 'Read a verse aloud, then think of one time God or another person carried you through.'],
    'Sorrow': ['sorrow', 'Sorrow and Sadness', 'For a heavy or tearful heart, these passages tell of a God who is close to the brokenhearted and gives comfort.', 'It is all right to come as you are. Read slowly and tell God what hurts.'],
    'Loss & Grief': ['grief-and-loss', 'Grief and Loss', 'For those mourning someone they love, these passages speak of comfort and the hope of the resurrection.', 'Grief takes time. Return to one verse as often as you need, and let someone sit with you.'],
    'Pain & Trials': ['trials', 'Pain and Trials', 'When you are being tested, these passages speak of perseverance and the restoration God promises.', 'After reading, ask what you need today, and ask someone you trust to pray with you.'],
    'Sickness': ['healing', 'Healing and Sickness', 'For times of illness, your own or a loved one\'s, these passages speak of God\'s strength, healing and prayer.', 'Pray these alongside the care of a doctor, and ask others to pray with you.']
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const write = (path, text) => {
    const url = new URL(path, root);
    mkdirSync(new URL('./', url), { recursive: true });
    writeFileSync(url, text);
};

const labels = [...new Set(verses.map((v) => v.seasonLabel))];
for (const label of labels) {
    if (!SEASONS[label]) throw new Error(`Add an entry for the season "${label}" in tools/build-pages.mjs`);
}
labels.sort((a, b) => verses.filter((v) => v.seasonLabel === b).length - verses.filter((v) => v.seasonLabel === a).length);
const path = (label) => `/verses/${SEASONS[label][0]}/`;
const seasonLinks = (skip) => `<ul>
${labels.filter((l) => l !== skip).map((l) => `      <li><a href="${path(l)}">Bible Verses for ${esc(SEASONS[l][1])}</a></li>`).join('\n')}
    </ul>`;

function page({ url, title, description, body }) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${url}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${url}">
  <meta property="og:image" content="${SITE}/og-preview.png">
  <link rel="stylesheet" href="/pages.css">
</head>
<body>
  <nav><a href="/">Uplifting Scriptures</a> › <a href="/verses/">Verses by season</a></nav>
  <main>
${body}
  </main>
  <footer>Scripture quotations are from the Berean Standard Bible (BSB), which is in the public domain.</footer>
</body>
</html>
`;
}

for (const label of labels) {
    const [, phrase, intro, tip] = SEASONS[label];
    const list = verses.filter((v) => v.seasonLabel === label);
    const heading = `Bible Verses for ${phrase}`;
    write(`.${path(label)}index.html`, page({
        url: path(label),
        title: `${list.length} ${heading} (BSB)`,
        description: `${list.length} Bible verses for ${phrase.toLowerCase()}, including ${list.slice(0, 3).map((v) => v.reference).join(', ')}. Full text in one quiet, ad-free page.`,
        body: `    <h1>${esc(heading)}</h1>
    <p>${esc(intro)}</p>
    <p><em>${esc(tip)}</em></p>
${list.map((v) => `    <section>
      <h2>${esc(v.title)}</h2>
      <blockquote>${v.body.map((t) => `<p>${esc(t)}</p>`).join('')}</blockquote>
      <p class="ref">${esc(v.reference)} (BSB)</p>
    </section>`).join('\n')}
    <p><a class="button" href="/">Read in the book</a></p>
    <h2>Other seasons</h2>
    ${seasonLinks(label)}`
    }));
}

write('verses/index.html', page({
    url: '/verses/',
    title: 'Uplifting Bible Verses by Season of Life',
    description: `${verses.length} uplifting Bible verses grouped by what you are going through: anxiety, grief, weariness, hope and more.`,
    body: `    <h1>Uplifting Bible Verses by Season of Life</h1>
    <p>Choose what you are going through and read the passages gathered for it.</p>
    ${seasonLinks()}`
}));

const urls = ['/', '/verses/', ...labels.map(path)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${labels.length} season pages`);
