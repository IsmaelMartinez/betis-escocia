import { afterEach, describe, it, expect } from "vitest";
import { EFEMERIDES_EN } from "@/data/efemerides.en";
import { MORE_EFEMERIDES } from "@/data/efemerides.more";
import {
  getEfemeridesForDate,
  getCategoryEmoji,
  getCategoryLabel,
  EFEMERIDES,
  EFEMERIDES_FALLBACKS,
} from "@/data/efemerides";

describe("efemerides data", () => {
  describe("EFEMERIDES data structure", () => {
    it("has entries indexed by MM-DD format", () => {
      const keys = Object.keys(EFEMERIDES);
      expect(keys.length).toBeGreaterThan(0);

      keys.forEach((key) => {
        expect(key).toMatch(/^\d{2}-\d{2}$/);
      });
    });

    it("each entry has required fields", () => {
      Object.values(EFEMERIDES).forEach((events) => {
        events.forEach((event) => {
          expect(event).toHaveProperty("year");
          expect(event).toHaveProperty("title");
          expect(event).toHaveProperty("description");
          expect(event).toHaveProperty("category");
          expect(typeof event.year).toBe("number");
          expect(typeof event.title).toBe("string");
          expect(typeof event.description).toBe("string");
          expect(event.title.length).toBeGreaterThan(0);
          expect(event.description.length).toBeGreaterThan(0);
        });
      });
    });

    it("uses valid category values", () => {
      const validCategories = [
        "titulo",
        "gol",
        "fichaje",
        "fundacion",
        "anecdota",
        "europa",
        "cumple",
        "escocia",
      ];

      Object.values(EFEMERIDES).forEach((events) => {
        events.forEach((event) => {
          expect(validCategories).toContain(event.category);
        });
      });
    });
  });

  describe("EFEMERIDES_FALLBACKS", () => {
    it("has at least one fallback", () => {
      expect(EFEMERIDES_FALLBACKS.length).toBeGreaterThan(0);
    });

    it("has one fallback per month", () => {
      expect(EFEMERIDES_FALLBACKS.length).toBe(12);
    });

    it("fallbacks have year 0", () => {
      EFEMERIDES_FALLBACKS.forEach((fallback) => {
        expect(fallback.year).toBe(0);
      });
    });

    it("fallbacks are Scotland-themed", () => {
      EFEMERIDES_FALLBACKS.forEach((fallback) => {
        expect(fallback.category).toBe("escocia");
      });
    });
  });

  describe("MORE_EFEMERIDES", () => {
    const all = Object.entries(MORE_EFEMERIDES).flatMap(([key, list]) =>
      list.map((e) => ({ key, ...e })),
    );

    it("uses real calendar dates and years", () => {
      for (const { key, year } of all) {
        const date = new Date(`${year}-${key}T12:00:00Z`);
        expect(date.toISOString().slice(5, 10), `${year}-${key}`).toBe(key);
        expect(year).toBeLessThanOrEqual(2026);
      }
    });

    it("has every text in both languages, with no repeated entry", () => {
      for (const { key, es, en } of all) {
        for (const text of [es.title, es.description, en.title, en.description])
          expect(text.length, key).toBeGreaterThan(5);
        expect(en.description, key).not.toBe(es.description);
      }
      expect(new Set(all.map((e) => `${e.year} ${e.es.title}`)).size).toBe(
        all.length,
      );
    });

    it("has no disasters or sad news", () => {
      const sad =
        /(?<!\p{L})(muere|muerte|muertos?|murió|desastre|tragedia|dies|died|killed|disaster|tragedy)(?!\p{L})/iu;
      expect("El jugador murió.").toMatch(sad);
      const texts = [
        ...Object.values(EFEMERIDES).flat(),
        ...Object.values(EFEMERIDES_EN).flat(),
        ...all.flatMap(({ es, en }) => [es, en]),
      ];
      for (const { title, description } of texts) {
        expect(`${title} ${description}`).not.toMatch(sad);
      }
    });

    it("means every day of the year has something to tell", () => {
      const empty: string[] = [];
      // A leap year, so that 29 February counts too
      for (let i = 0; i < 366; i++) {
        const date = new Date(2024, 0, 1 + i);
        if (EFEMERIDES_FALLBACKS.includes(getEfemeridesForDate(date)[0])) {
          empty.push(date.toDateString());
        }
      }
      expect(empty).toEqual([]);
    });

    it("joins both lists on the same day", () => {
      const result = getEfemeridesForDate(new Date(2024, 3, 23), "en");
      expect(result[0].year).toBe(2022);
    });
  });

  describe("getEfemeridesForDate", () => {
    const original = { ...MORE_EFEMERIDES };
    afterEach(() => {
      Object.assign(MORE_EFEMERIDES, original);
    });

    // Every day has an entry, so empty some to see the fallback
    const emptyDays = (...keys: string[]) =>
      keys.forEach((key) => (MORE_EFEMERIDES[key] = []));

    it("returns events for a date with data (April 28 - Liga title)", () => {
      const date = new Date(2024, 3, 28); // April 28
      const result = getEfemeridesForDate(date);

      expect(result.length).toBeGreaterThan(0);
      expect(result[0].year).toBe(1935);
      expect(result[0].category).toBe("titulo");
    });

    it("returns events for June 11 (Copa del Rey 2005)", () => {
      const date = new Date(2024, 5, 11); // June 11
      const result = getEfemeridesForDate(date);

      expect(result.length).toBeGreaterThan(0);
      expect(result.map((e) => e.title)).toContain("BETIS CAMPEÓN DE COPA");
    });

    it("returns a monthly Scotland fallback for a date without data", () => {
      emptyDays("01-02");
      const date = new Date(2024, 0, 2); // January 2
      const result = getEfemeridesForDate(date);

      expect(result.length).toBe(1);
      expect(result[0].year).toBe(0);
      expect(result[0].category).toBe("escocia");
    });

    it("returns the correct monthly fallback for the given month", () => {
      emptyDays("01-02", "08-27");
      const janDate = new Date(2024, 0, 2); // January
      const augDate = new Date(2024, 7, 27); // August

      const janResult = getEfemeridesForDate(janDate);
      const augResult = getEfemeridesForDate(augDate);

      expect(janResult[0].title).toContain("Enero");
      expect(augResult[0].title).toContain("Agosto");
    });

    it("returns Scotland events for Scotland-specific dates", () => {
      const date = new Date(2024, 0, 25); // January 25 - Burns Night
      const result = getEfemeridesForDate(date);

      expect(result.length).toBeGreaterThan(0);
      expect(result[0].category).toBe("escocia");
      expect(result[0].title).toContain("Robert Burns");
    });
  });

  describe("getCategoryEmoji", () => {
    it("returns trophy for titulo", () => {
      expect(getCategoryEmoji("titulo")).toBe("🏆");
    });

    it("returns football for gol", () => {
      expect(getCategoryEmoji("gol")).toBe("⚽");
    });

    it("returns pen for fichaje", () => {
      expect(getCategoryEmoji("fichaje")).toBe("✍️");
    });

    it("returns building for fundacion", () => {
      expect(getCategoryEmoji("fundacion")).toBe("🏛️");
    });

    it("returns book for anecdota", () => {
      expect(getCategoryEmoji("anecdota")).toBe("📖");
    });

    it("returns globe for europa", () => {
      expect(getCategoryEmoji("europa")).toBe("🌍");
    });

    it("returns Scotland flag for escocia", () => {
      expect(getCategoryEmoji("escocia")).toBe("🏴󠁧󠁢󠁳󠁣󠁴󠁿");
    });
  });

  describe("getCategoryLabel", () => {
    it("returns correct labels for all categories", () => {
      expect(getCategoryLabel("titulo")).toBe("Título");
      expect(getCategoryLabel("gol")).toBe("Golazo");
      expect(getCategoryLabel("fichaje")).toBe("Fichaje");
      expect(getCategoryLabel("fundacion")).toBe("Fundación");
      expect(getCategoryLabel("anecdota")).toBe("Bético");
      expect(getCategoryLabel("europa")).toBe("Europa");
      expect(getCategoryLabel("escocia")).toBe("Escocia");
    });
  });
});
