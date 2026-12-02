# Uplifting Scriptures

A quiet, ad-free reading space with **100 Bible passages for different seasons of life**, presented in a 3D hardcover book that opens and turns its pages.

**Live site:** [upliftingscriptures.com](https://upliftingscriptures.com)

All Scripture quotations are from the **Berean Standard Bible (BSB)**, a text that has been dedicated to the public domain.

## Features

- **3D hardcover book** built with CSS 3D transforms: click the cover to open it, and watch the pages turn.
- **100 passages in 8 seasons:** pick a season such as *Fear & Anxiety* or *Loss & Grief*, or read them all.
- **Reading options:** 7 fonts, 4 page themes and 7 background colours, all remembered the next time you visit.
- **Fireflies:** soft, glowing particles drift behind the book (can be switched off).
- **Works on laptops, tablets and phones**, in portrait and sideways.
- **Accessible by design:** labelled controls, keyboard navigation, and reduced animation for people who prefer it (`prefers-reduced-motion`).
- **No build step, no ads and no analytics scripts:** plain HTML, CSS and JavaScript.

## Using the book

| Action | How |
| --- | --- |
| Open the book | Click the cover, or press **Open** |
| Next / previous passage | Click the right / left page, press **Next →** / **← Prev**, or use the **→** / **←** arrow keys |
| Close the book | Press **Close** |
| Choose a season, font or theme | Use the **Season**, **Font** and **Theme** pills (available while the book is open) |
| Change the background or turn fireflies on or off | Use the **Background** and **Fireflies** pills (always available) |
| Close a menu or the About & Support popup | Press **Esc** |

The pages only turn when there is somewhere to go: at the first or last passage of a season, that side of the book no longer responds to clicks.

## The passages

`db.json` holds 100 passages across 8 seasons:

| Season | Passages |
| --- | ---: |
| Fear & Anxiety | 36 |
| Difficulty | 16 |
| Weariness | 12 |
| Hopelessness | 11 |
| Sorrow | 10 |
| Loss & Grief | 6 |
| Pain & Trials | 6 |
| Sickness | 3 |

## Built with

- HTML, CSS and JavaScript (ES modules), with no framework and no build step
- [Tailwind CSS](https://tailwindcss.com) via CDN for a few layout utilities
- [Google Fonts](https://fonts.google.com): Cormorant Garamond, Cardo, Cinzel, Google Sans, Inter, Libre Baskerville, Lora, Merriweather and Roboto
- [Jest](https://jestjs.io) 30 with jsdom for tests

## Project structure

```
uplifting-scriptures/
├── index.html         Page markup: the 3D book, control bar and About & Support popup
├── style.css          All styling: the book, themes, fonts, backgrounds and phone layouts
├── index.js           Book open/close, page turning, dropdowns, fireflies, About popup
├── api.js             Loads, filters and pages through the passages in db.json
├── db.json            The 100 passages
├── api.test.js        Tests for api.js
├── index.test.js      Tests for the book controls in index.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Run it locally

The page loads `db.json` with `fetch()` and uses ES modules, so it has to be served over HTTP. Opening `index.html` straight from your files (`file://`) will not work.

From the project folder, start any static server. For example, with Python:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

An internet connection is needed for Tailwind and Google Fonts, which load from their CDNs.

## Run the tests

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm test
```

`api.test.js` checks loading and caching, the season list, season filtering and the two-page spread lookup (including empty seasons). `index.test.js` checks that the book opens and closes and keeps its ARIA attributes in step.

## Add or edit passages

Each passage in `db.json` looks like this:

```json
{
  "id": 1,
  "seasonLabel": "Difficulty",
  "title": "God Intended for Good",
  "reference": "Genesis 50:20",
  "body": [
    "As for you, what you intended against me for evil, God intended for good, in order to accomplish a day like this—to preserve the lives of many people."
  ]
}
```

| Field | Meaning |
| --- | --- |
| `id` | A unique number for the passage |
| `seasonLabel` | The season it belongs to. The Season menu is built from these labels (sorted A to Z), so a new label creates a new season automatically |
| `title` | A short heading shown above the passage |
| `reference` | The Bible reference shown with the passage |
| `body` | An array of paragraphs. Most passages have one; a few have more |

Passages appear in the order they are listed in `db.json`.

If you change the number of passages, also update the line *100 Passages for Different Seasons* on the book cover in `index.html`.

## Customise the look

The starting font, theme and background are set on the `<body>` tag in `index.html`:

```html
<body data-theme="warm-parchment" data-font="current" data-bg="espresso-brown">
```

| Setting | Options (the `data-` values) |
| --- | --- |
| Fonts | `current` (Cormorant Garamond, the default), `georgia`, `libre-baskerville`, `merriweather`, `inter`, `roboto`, `cardo` |
| Themes | `warm-parchment` (default), `soft-sepia`, `dark-mode`, `clean-light` |
| Backgrounds | `espresso-brown` (default), `midnight-slate`, `forest-moss`, `dusty-aubergine`, `warm-taupe`, `sage-mist`, `linen-sand` |

To add an option, put a matching `body[data-…="…"]` block in `style.css` and a matching `<li class="pill-option">` in the relevant menu in `index.html`. If the new background is light, also add its value to `LIGHT_BACKGROUNDS` in `index.js` so the fireflies and controls adapt to it.

Visitors' choices are saved in their own browser (`localStorage`) under `uplifting_scriptures_font`, `uplifting_scriptures_theme`, `uplifting_scriptures_bg` and `uplifting_scriptures_fireflies`. Nothing is sent to a server.

## Deploy

There is nothing to build. Upload `index.html`, `style.css`, `index.js`, `api.js` and `db.json` to any static web host (GitHub Pages, cPanel hosting, Netlify, and so on), keeping them in the same folder.

## Scripture text and credit

The Scripture text is the **Berean Standard Bible (BSB)**.

> The Holy Bible, Berean Standard Bible, BSB is produced in cooperation with Bible Hub, Discovery Bible, OpenBible.com, and the Berean Bible Translation Committee. This text of God's Word has been dedicated to the public domain.

The BSB team [dedicated the text to the public domain on April 30, 2023](https://berean.bible/terms.htm). Attribution is appreciated but not required. The team asks that the Berean name is not used on text that differs from the official wording, so keep the `body` of each passage word for word, including punctuation, if you edit `db.json`. The `title` of each passage is the site's own heading and is not part of the BSB text.

## Support

If Uplifting Scriptures encourages you and you would like to support its developer, you can do so on [Ko-fi](https://ko-fi.com/upliftingscriptures). Supporting is entirely voluntary, and the site stays ad-free either way.

## Copyright

Copyright © 2026 karumenick-dev. All rights reserved. The code and design of this site may not be copied, modified or redistributed without permission. The Scripture text is the Berean Standard Bible, which is in the public domain (see above).
