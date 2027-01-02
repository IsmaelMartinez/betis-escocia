import { describe, it, expect } from "vitest";
import { JOAQUIN_MOMENTS } from "@/data/joaquin";
import { ERAS } from "@/data/leyendas";
import { CHAPTERS, PROPOSAL } from "@/data/pena-historia";

describe("English texts cover all the Spanish content", () => {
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
