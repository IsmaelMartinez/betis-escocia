import { describe, it, expect } from "vitest";
import { EFEMERIDES, getEfemeridesForDate } from "@/data/efemerides";
import { getCategoryEmoji, getCategoryLabel } from "@/lib/efemerides";
import {
  GET,
  generateStaticParams,
} from "@/app/api/efemerides/[locale]/[day]/route";

describe("efemerides data", () => {
  const all = Object.entries(EFEMERIDES).flatMap(([key, list]) =>
    list.map((e) => ({ key, ...e })),
  );

  describe("EFEMERIDES", () => {
    it("uses real calendar dates and years", () => {
      for (const { key, year } of all) {
        expect(key).toMatch(/^\d{2}-\d{2}$/);
        // Samhain has no year
        if (year === 0) continue;
        const date = new Date(`${year}-${key}T12:00:00Z`);
        expect(date.toISOString().slice(5, 10), `${year}-${key}`).toBe(key);
        expect(year).toBeLessThanOrEqual(2026);
      }
    });

    it("uses valid category values", () => {
      for (const { key, category } of all) {
        expect(getCategoryEmoji(category), key).toBeTruthy();
        expect(getCategoryLabel(category), key).toBeTruthy();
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
      for (const { title, description } of all.flatMap(({ es, en }) => [
        es,
        en,
      ])) {
        expect(`${title} ${description}`).not.toMatch(sad);
      }
    });

    it("means every day of the year has something to tell", () => {
      const empty: string[] = [];
      // A leap year, so that 29 February counts too
      for (let i = 0; i < 366; i++) {
        const date = new Date(2024, 0, 1 + i);
        if (getEfemeridesForDate(date).length === 0) {
          empty.push(date.toDateString());
        }
      }
      expect(empty).toEqual([]);
    });
  });

  describe("getEfemeridesForDate", () => {
    it("returns events for a date with data (April 28 - Liga title)", () => {
      const result = getEfemeridesForDate(new Date(2024, 3, 28));

      expect(result[0].year).toBe(1935);
      expect(result[0].category).toBe("titulo");
    });

    it("returns events for June 11 (Copa del Rey 2005)", () => {
      const result = getEfemeridesForDate(new Date(2024, 5, 11));

      expect(result.map((e) => e.title)).toContain("BETIS CAMPEÓN DE COPA");
    });

    it("returns the texts in the language asked for", () => {
      const [copa] = getEfemeridesForDate(new Date(2026, 3, 23), "en");
      expect(copa).toMatchObject({
        year: 2022,
        category: "titulo",
        title: "BETIS WIN THE COPA DEL REY",
      });
      expect(getCategoryLabel("escocia", "en")).toBe("Scotland");
    });

    it("returns Scotland events for Scotland-specific dates", () => {
      const result = getEfemeridesForDate(new Date(2024, 0, 25)); // Burns Night

      expect(result[0].category).toBe("escocia");
      expect(result[0].title).toContain("Robert Burns");
    });
  });

  describe("/api/efemerides/[locale]/[day]", () => {
    it("is generated for all 366 days in both languages", () => {
      const params = generateStaticParams();
      expect(params).toHaveLength(732);
      expect(params).toContainEqual({ locale: "en", day: "02-29" });
    });

    it("serves the entries of that day, 29 February included", async () => {
      const res = await GET(new Request("http://localhost/"), {
        params: Promise.resolve({ locale: "en", day: "02-29" }),
      });

      expect(await res.json()).toEqual(
        getEfemeridesForDate(new Date(2024, 1, 29), "en"),
      );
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
