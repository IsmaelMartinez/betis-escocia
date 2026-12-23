import { describe, it, expect } from "vitest";
import {
  getCompetitionBadge,
  getCompetitionDisplayName,
} from "@/lib/constants/competitions";

describe("competition badges", () => {
  it("shows LaLiga, nearly every fixture, in saltire blue rather than red", () => {
    expect(getCompetitionBadge("Primera Division")).toBe(
      "bg-tartan-blue text-white",
    );
    expect(getCompetitionDisplayName("Primera Division")).toBe("LaLiga");
  });

  it("uses flat Tartán bético colours with their own text colour", () => {
    for (const comp of [
      "Primera Division",
      "UEFA Champions League",
      "UEFA Europa League",
      "UEFA Conference League",
      "Supercopa de España",
      "Copa del Rey",
      "Club Friendlies",
    ]) {
      const badge = getCompetitionBadge(comp);
      expect(badge).not.toMatch(/red|gradient/);
      expect(badge).toMatch(/\btext-/);
    }
    // Gold needs dark text to be readable.
    expect(getCompetitionBadge("Copa del Rey")).toBe(
      "bg-betis-oro text-tartan-navy",
    );
  });

  it("keeps unknown competitions under their own name", () => {
    expect(getCompetitionDisplayName("Club Friendlies")).toBe(
      "Club Friendlies",
    );
    expect(getCompetitionBadge("Club Friendlies")).toBe(
      "bg-tartan-green text-white",
    );
  });
});
