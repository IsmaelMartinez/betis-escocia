import { describe, it, expect } from "vitest";
import {
  EFEMERIDES,
  EFEMERIDES_FALLBACKS,
  getCategoryLabel,
  getEfemeridesForDate,
} from "@/data/efemerides";
import { EFEMERIDES_EN, EFEMERIDES_FALLBACKS_EN } from "@/data/efemerides.en";
import { MORE_EFEMERIDES } from "@/data/efemerides.more";
import { JOAQUIN_MOMENTS } from "@/data/joaquin";
import { ERAS } from "@/data/leyendas";
import { CHAPTERS, PROPOSAL } from "@/data/pena-historia";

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
    const [copa] = getEfemeridesForDate(new Date(2026, 3, 23), "en");
    expect(copa).toMatchObject({
      year: 2022,
      category: "titulo",
      title: "BETIS WIN THE COPA DEL REY",
    });
    const lottery = MORE_EFEMERIDES["12-22"];
    MORE_EFEMERIDES["12-22"] = [];
    const [fallback] = getEfemeridesForDate(new Date(2026, 11, 22), "en");
    MORE_EFEMERIDES["12-22"] = lottery;
    expect(fallback.title).toBe("December: Edinburgh lights up");
    expect(getCategoryLabel("escocia", "en")).toBe("Scotland");
  });

  it("translates the peña's story, every legend and Joaquín moment", () => {
    expect(PROPOSAL.lines.en).toHaveLength(PROPOSAL.lines.es.length);
    const texts = [
      ...CHAPTERS.map((c) => c.text),
      ...ERAS.flatMap((e) => e.players.map((p) => p.text)),
      ...JOAQUIN_MOMENTS.map((m) => m.text),
    ];
    for (const { es, en } of texts) {
      expect(en).toBeTruthy();
      expect(en).not.toBe(es);
    }
  });
});
