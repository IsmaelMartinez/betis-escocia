import { describe, it, expect } from "vitest";
import {
  ROUTES,
  localeFromPath,
  ordinal,
  translatePath,
} from "@/lib/i18n/locale";

describe("localeFromPath", () => {
  it("is English only under /en", () => {
    expect(localeFromPath("/en")).toBe("en");
    expect(localeFromPath("/en/matches/1")).toBe("en");
    expect(localeFromPath("/")).toBe("es");
    expect(localeFromPath("/entradas")).toBe("es");
    expect(localeFromPath(null)).toBe("es");
  });
});

describe("translatePath", () => {
  it("maps every page both ways", () => {
    for (const { es, en } of Object.values(ROUTES)) {
      expect(translatePath(es, "en")).toBe(en);
      expect(translatePath(en, "es")).toBe(es);
    }
  });

  it("keeps the match being shown", () => {
    expect(translatePath("/partidos/501", "en")).toBe("/en/matches/501");
    expect(translatePath("/en/matches/501", "es")).toBe("/partidos/501");
  });

  it("goes home from an unknown page", () => {
    expect(translatePath("/nada", "en")).toBe("/en");
    expect(translatePath("/en/nope", "es")).toBe("/");
  });
});

describe("ordinal", () => {
  it("follows each language", () => {
    expect(ordinal(5, "es")).toBe("5º");
    expect([1, 2, 3, 4, 11, 12, 13, 20].map((n) => ordinal(n, "en"))).toEqual([
      "1st",
      "2nd",
      "3rd",
      "4th",
      "11th",
      "12th",
      "13th",
      "20th",
    ]);
  });
});
