import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import sitemap from "../../../src/app/sitemap";

const BASE_URL = "https://betis-escocia.vercel.app";

describe("sitemap", () => {
  const mockDate = new Date("2025-01-01T12:00:00.000Z");

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(mockDate);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("emits the home page with weekly cadence and priority 1", () => {
    const home = sitemap().find((page) => page.url === BASE_URL);
    expect(home).toEqual({
      url: BASE_URL,
      lastModified: mockDate,
      changeFrequency: "weekly",
      priority: 1,
    });
  });

  it("emits /partidos with daily cadence and priority 0.9", () => {
    const partidos = sitemap().find(
      (page) => page.url === `${BASE_URL}/partidos`,
    );
    expect(partidos).toEqual({
      url: `${BASE_URL}/partidos`,
      lastModified: mockDate,
      changeFrequency: "daily",
      priority: 0.9,
    });
  });

  it("emits every public route exactly once", () => {
    const urls = sitemap().map((p) => p.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.sort()).toEqual(
      [
        BASE_URL,
        `${BASE_URL}/partidos`,
        `${BASE_URL}/clasificacion`,
        `${BASE_URL}/la-pena`,
        `${BASE_URL}/visita`,
        `${BASE_URL}/historia`,
        `${BASE_URL}/en`,
        `${BASE_URL}/en/matches`,
        `${BASE_URL}/en/table`,
        `${BASE_URL}/en/club`,
        `${BASE_URL}/en/visit`,
        `${BASE_URL}/en/history`,
      ].sort(),
    );
  });

  it("leaves out pages merged in the redesign", () => {
    const urls = sitemap().map((p) => p.url);
    for (const old of [
      "/nosotros",
      "/unete",
      "/jugadores-historicos",
      "/joaquin",
    ]) {
      expect(urls).not.toContain(`${BASE_URL}${old}`);
    }
  });

  it("ranks La Peña and the visitors' guide above the other monthly pages", () => {
    const pages = sitemap();
    const p = (path: string) =>
      pages.find((x) => x.url === `${BASE_URL}${path}`)?.priority;
    expect(p("/la-pena")).toBe(0.9);
    expect(p("/visita")).toBe(0.9);
    expect(p("/historia")).toBe(0.7);
  });
});
