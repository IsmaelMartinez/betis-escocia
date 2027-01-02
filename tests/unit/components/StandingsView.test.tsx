import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import StandingsView from "@/components/pages/StandingsView";
import { getCachedStandings } from "@/lib/standings/cachedStandings";
import type { Locale } from "@/lib/i18n/locale";

vi.mock("@/lib/standings/cachedStandings", () => ({
  getCachedStandings: vi.fn(),
}));

const row = (position: number, id: number, shortName: string) => ({
  position,
  team: {
    id,
    name: `${shortName} CF`,
    shortName,
    tla: shortName.slice(0, 3).toUpperCase(),
    crest: `https://crests.example/${id}.png`,
  },
  playedGames: 17,
  form: "W,D,L",
  won: 9,
  draw: 3,
  lost: 5,
  points: 30,
  goalsFor: 20,
  goalsAgainst: 16,
  goalDifference: 4,
});

/** Renders the view: the async table sits inside ErrorBoundary > Suspense. */
async function renderView(locale: Locale) {
  const view = StandingsView({ locale }) as ReactElement<{
    children: ReactElement<{ children: ReactElement<{ locale: Locale }> }>;
  }>;
  const content = view.props.children.props.children;
  const type = content.type as (p: { locale: Locale }) => Promise<ReactElement>;
  return render(await type(content.props));
}

const rowOf = (team: string) => screen.getByText(team).closest("tr")!;

// A block body: a returned mock would be run by Vitest as a teardown.
beforeEach(() => {
  vi.mocked(getCachedStandings).mockReset();
});

describe.each([
  {
    locale: "es" as const,
    relegationBadge: "DESC",
    relegation: "Descenso",
    columns: "Pos Equipo Pts PJ G E P DG Forma",
    unavailable: "Clasificación no disponible",
    matches: { name: "Ver partidos", href: "/partidos" },
  },
  {
    locale: "en" as const,
    relegationBadge: "REL",
    relegation: "Relegation",
    columns: "Pos Team Pts P W D L GD Form",
    unavailable: "Table not available",
    matches: { name: "See matches", href: "/en/matches" },
  },
])("StandingsView ($locale)", (t) => {
  it("lists the table, highlights Betis and explains the badges", async () => {
    vi.mocked(getCachedStandings).mockResolvedValue({
      standings: {
        table: [
          row(1, 81, "Barça"),
          row(5, 90, "Real Betis"),
          row(7, 559, "Sevilla"),
          row(10, 95, "Valencia"),
          row(18, 82, "Getafe"),
        ],
      },
      lastUpdated: "2027-01-02T12:00:00Z",
    });
    await renderView(t.locale);

    expect(
      screen.getAllByRole("columnheader").map((th) => th.textContent),
    ).toEqual(t.columns.split(" "));
    expect(screen.getAllByRole("row")).toHaveLength(6);

    expect(rowOf("Real Betis")).toHaveClass("bg-betis-verde-pale");
    expect(rowOf("Barça")).not.toHaveClass("bg-betis-verde-pale");

    for (const [team, badge] of [
      ["Barça", "UCL"],
      ["Real Betis", "UEL"],
      ["Sevilla", "UECL"],
      ["Getafe", t.relegationBadge],
    ]) {
      expect(within(rowOf(team)).getByText(badge)).toBeInTheDocument();
    }
    expect(
      within(rowOf("Valencia")).queryByText(/^(UCL|UEL|UECL|DESC|REL)$/),
    ).toBeNull();

    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(
      [
        "UCLChampions League",
        "UELEuropa League",
        "UECLConference League",
        `${t.relegationBadge}${t.relegation}`,
      ],
    );
  });

  it("says the table is unavailable when it cannot be loaded", async () => {
    vi.mocked(getCachedStandings).mockRejectedValue(new Error("API down"));
    await renderView(t.locale);

    expect(screen.getByRole("alert")).toHaveTextContent(t.unavailable);
    expect(screen.getByRole("link", { name: t.matches.name })).toHaveAttribute(
      "href",
      t.matches.href,
    );
    expect(screen.queryByRole("table")).toBeNull();
  });
});
