/**
 * @jest-environment node
 */
import { jest, describe, beforeEach, test, expect } from "@jest/globals";
import {
  loadAllVerses,
  getAvailableSeasons,
  getVersesBySeason,
  getBookSpread,
} from "./api.js";

const SAMPLE_VERSES = [
  {
    id: 1,
    seasonLabel: "Winter",
    title: "Morning Stillness",
    reference: "Psalm 46:10",
    body: ["Be still and know."],
  },
  {
    id: 2,
    seasonLabel: "Autumn",
    title: "Steady Ground",
    reference: "Isaiah 26:3",
    body: ["You keep him in perfect peace."],
  },
  {
    id: 3,
    seasonLabel: "Winter",
    title: "Quiet Hope",
    reference: "Lamentations 3:22",
    body: ["His mercies never come to an end."],
  },
];

describe("api.js scripture data API", () => {
  beforeEach(() => {
    jest.resetModules();
    global.fetch = jest.fn();
  });

  test("loadAllVerses fetches ./db.json and caches results across calls", async () => {
    const { loadAllVerses: freshLoad } = await import("./api.js");
    global.fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ verses: SAMPLE_VERSES }),
    });

    const firstCall = await freshLoad();
    const secondCall = await freshLoad();

    expect(firstCall).toEqual(SAMPLE_VERSES);
    expect(secondCall).toBe(firstCall);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith("./db.json");
  });

  test("loadAllVerses throws a descriptive HTTP error when response is not ok", async () => {
    const { loadAllVerses: freshLoad } = await import("./api.js");
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    await expect(freshLoad()).rejects.toThrow(/404/);
  });

  test("getAvailableSeasons returns deduplicated, sorted season labels", async () => {
    const { getAvailableSeasons: freshSeasons } = await import("./api.js");
    global.fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ verses: SAMPLE_VERSES }),
    });

    const seasons = await freshSeasons();
    expect(seasons).toEqual(["Autumn", "Winter"]);
  });

  test("getVersesBySeason filters case-insensitively and returns all when 'all'", async () => {
    const { getVersesBySeason: freshBySeason } = await import("./api.js");
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ verses: SAMPLE_VERSES }),
    });

    const all = await freshBySeason("all");
    const winterOnly = await freshBySeason("  winter ");

    expect(all).toHaveLength(3);
    expect(winterOnly.map((v) => v.id)).toEqual([1, 3]);
  });

  test("getBookSpread wraps negative/out-of-range indices and handles empty seasons", async () => {
    const { getBookSpread: freshSpread } = await import("./api.js");
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ verses: SAMPLE_VERSES }),
    });

    const wrapped = await freshSpread(-1, "Winter");
    expect(wrapped.total).toBe(2);
    expect(wrapped.verseIndex).toBe(1);
    expect(wrapped.leftPage.id).toBe(3);
    expect(wrapped.rightPage.id).toBe(1);

    const empty = await freshSpread(0, "Spring");
    expect(empty).toEqual({
      leftPage: null,
      rightPage: null,
      verseIndex: 0,
      total: 0,
      seasonLabel: "Spring",
    });
  });
});
