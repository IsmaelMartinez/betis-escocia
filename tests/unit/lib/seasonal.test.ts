import { describe, it, expect } from "vitest";
import { getSeason, getSeasonalGreeting } from "@/lib/seasonal";

const at = (iso: string) => new Date(iso);

describe("seasonal greetings", () => {
  it("follows the Scottish calendar from December to Reyes", () => {
    expect(getSeason(at("2026-11-30T12:00:00Z"))).toBeNull();
    expect(getSeason(at("2026-12-01T00:30:00Z"))).toBe("navidad");
    expect(getSeason(at("2026-12-25T12:00:00Z"))).toBe("navidad");
    expect(getSeason(at("2026-12-30T23:59:00Z"))).toBe("navidad");
    expect(getSeason(at("2026-12-31T00:00:00Z"))).toBe("hogmanay");
    expect(getSeason(at("2027-01-01T23:00:00Z"))).toBe("hogmanay");
    expect(getSeason(at("2027-01-02T00:00:00Z"))).toBe("reyes");
    expect(getSeason(at("2027-01-06T23:59:00Z"))).toBe("reyes");
    expect(getSeason(at("2027-01-07T00:00:00Z"))).toBeNull();
    expect(getSeason(at("2027-07-15T12:00:00Z"))).toBeNull();
  });

  it("wishes a happy next year on Hogmanay", () => {
    expect(getSeasonalGreeting(at("2026-12-31T18:00:00Z"))?.text).toContain(
      "próspero 2027",
    );
    expect(getSeasonalGreeting(at("2027-01-01T10:00:00Z"))?.text).toContain(
      "próspero 2027",
    );
  });

  it("speaks English on the English page", () => {
    expect(getSeasonalGreeting(at("2026-12-24T12:00:00Z"), "en")).toMatchObject(
      {
        season: "navidad",
        icon: "🎄",
        text: "Merry Christmas from the Peña Bética Escocesa!",
      },
    );
    expect(getSeasonalGreeting(at("2027-01-05T12:00:00Z"), "en")?.text).toBe(
      "Happy Three Kings' Day from the peña!",
    );
  });

  it("says nothing outside the season", () => {
    expect(getSeasonalGreeting(at("2027-03-01T12:00:00Z"))).toBeNull();
  });
});
