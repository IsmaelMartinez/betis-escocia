import { describe, it, expect } from "vitest";
import {
  EFEMERIDES,
  EFEMERIDES_FALLBACKS,
  getCategoryLabel,
  getEfemeridesForDate,
} from "@/data/efemerides";
import { EFEMERIDES_EN, EFEMERIDES_FALLBACKS_EN } from "@/data/efemerides.en";
import { JOAQUIN_MOMENTS, joaquinMoments } from "@/data/joaquin";
import { LEYENDAS, legends } from "@/data/leyendas";
import { LEYENDAS_EN } from "@/data/leyendas.en";

describe("English texts cover all the Spanish content", () => {
  it("has every date of «Tal día como hoy»", () => {
    const shape = (o: Record<string, unknown[]>) =>
      Object.entries(o)
        .map(([key, list]) => `${key}:${list.length}`)
        .sort();
    expect(shape(EFEMERIDES_EN)).toEqual(shape(EFEMERIDES));
    expect(EFEMERIDES_FALLBACKS_EN).toHaveLength(EFEMERIDES_FALLBACKS.length);
  });

  it("keeps year and category and changes the text", () => {
    const [uefa, copa] = getEfemeridesForDate(new Date(2026, 3, 23), "en");
    expect(uefa.year).toBe(2005);
    expect(copa).toMatchObject({
      year: 2022,
      category: "titulo",
      title: "BETIS WIN THE COPA DEL REY",
    });
    const [fallback] = getEfemeridesForDate(new Date(2026, 11, 27), "en");
    expect(fallback.title).toBe("December: Edinburgh lights up");
    expect(getCategoryLabel("escocia", "en")).toBe("Scotland");
  });

  it("has every legend, with a quote and stats where there is one", () => {
    expect(Object.keys(LEYENDAS_EN).sort()).toEqual(
      LEYENDAS.map((p) => p.id).sort(),
    );
    for (const p of LEYENDAS) {
      const en = LEYENDAS_EN[p.id];
      expect(Boolean(en.quote), p.id).toBe(Boolean(p.quote));
      expect(Boolean(en.stats), p.id).toBe(Boolean(p.stats));
    }
    expect(legends("en")).toHaveLength(LEYENDAS.length);
  });

  it("has every Joaquín moment", () => {
    joaquinMoments("en").forEach((m, i) => {
      expect(m.description).not.toBe(JOAQUIN_MOMENTS[i].description);
    });
  });
});
