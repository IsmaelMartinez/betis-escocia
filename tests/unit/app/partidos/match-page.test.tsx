import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import type { Match } from "@/types/match";
import MatchDetailPage, {
  generateMetadata,
} from "@/app/partidos/[matchId]/page";
import EnglishMatchDetailPage, {
  generateMetadata as generateEnglishMetadata,
} from "@/app/en/matches/[matchId]/page";
import { getCachedMatchById } from "@/lib/matches/cachedMatches";

vi.mock("@/lib/matches/cachedMatches", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/matches/cachedMatches")>()),
  getCachedMatchById: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/partidos/501"),
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));
vi.mock("next/image", () => ({
  // eslint-disable-next-line jsx-a11y/alt-text
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

const team = (id: number, name: string) => ({
  id,
  name,
  shortName: name,
  tla: name.slice(0, 3).toUpperCase(),
  crest: `https://crests.example/${id}.png`,
});
const BETIS = team(90, "Real Betis Balompié");
const SEVILLA = team(559, "Sevilla FC");

function match(overrides: Partial<Match> = {}): Match {
  return {
    id: 501,
    utcDate: "2027-01-04T20:00:00Z",
    status: "TIMED",
    matchday: 18,
    stage: "REGULAR_SEASON",
    lastUpdated: "2026-12-20T10:00:00Z",
    homeTeam: BETIS,
    awayTeam: SEVILLA,
    score: {
      duration: "REGULAR",
      fullTime: { home: null, away: null },
      halfTime: { home: null, away: null },
    },
    competition: {
      id: 2014,
      name: "Primera Division",
      code: "PD",
      type: "LEAGUE",
      emblem: "https://crests.example/PD.png",
    },
    season: {
      id: 1,
      startDate: "2026-08-15",
      endDate: "2027-05-30",
      currentMatchday: 17,
    },
    ...overrides,
  };
}

async function renderPage(id: string, Page = MatchDetailPage) {
  return render(await Page({ params: Promise.resolve({ matchId: id }) }));
}

// Braces matter: a function returned from beforeEach is run as teardown.
beforeEach(() => {
  vi.mocked(getCachedMatchById).mockReset();
});

describe("/partidos/[matchId]", () => {
  it("shows a finished home match with its full score breakdown", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({
        status: "FINISHED",
        score: {
          duration: "PENALTY_SHOOTOUT",
          fullTime: { home: 2, away: 2 },
          halfTime: { home: 1, away: 0 },
          extraTime: { home: 0, away: 0 },
          penalties: { home: 4, away: 3 },
        },
        referees: [
          { id: 1, name: "Árbitro Uno", type: "REFEREE", nationality: "Spain" },
          { id: 2, name: "Asistente Dos", type: "ASSISTANT", nationality: "" },
        ],
      }),
    );
    await renderPage("501");

    expect(getCachedMatchById).toHaveBeenCalledWith(501);
    expect(screen.getAllByText("2 - 2").length).toBeGreaterThan(0);
    expect(
      screen.getByText("04/01/2027 · 20:00 (hora de Escocia)"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Descanso: 1 - 0 · Prórroga: 0 - 0 · Penaltis: 4 - 3 · Árbitro: Árbitro Uno",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Estadio Benito Villamarín")).toBeInTheDocument();
    expect(screen.getByText("LaLiga · Jornada 18")).toBeInTheDocument();
    // Nothing raw from the API, and no invitation to a match already played.
    expect(screen.queryByText(/REGULAR_SEASON/)).toBeNull();
    expect(screen.queryByText(/Lo vemos en el/)).toBeNull();
    expect(screen.queryByText(/Hora por confirmar/)).toBeNull();
  });

  it("says the kick-off time is to be confirmed for a SCHEDULED away match", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({
        status: "SCHEDULED",
        utcDate: "2027-01-24T00:00:00Z",
        homeTeam: SEVILLA,
        awayTeam: BETIS,
      }),
    );
    await renderPage("501");

    expect(screen.queryByText(/00:00/)).toBeNull();
    expect(
      screen.getByText("24/01/2027 · Hora por confirmar"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Estadio/)).toBeNull();
    expect(screen.getByText(/Lo vemos en el/)).toBeInTheDocument();
  });

  it("shows the kick-off time once it is set", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(match({ status: "TIMED" }));
    await renderPage("501");
    expect(
      screen.getByText("04/01/2027 · hora de Escocia"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Hora por confirmar/)).toBeNull();
  });

  it("shows summer kick-offs in Scottish time, not the server's", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({ utcDate: "2027-05-15T23:30:00Z" }),
    );
    await renderPage("501");
    expect(screen.getByText("00:30")).toBeInTheDocument();
    expect(
      screen.getByText("16/05/2027 · hora de Escocia"),
    ).toBeInTheDocument();
  });

  it("marks a match being played", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({ status: "IN_PLAY" }),
    );
    await renderPage("501");
    expect(screen.getByText("En juego")).toBeInTheDocument();
  });

  it("is a 404 for an unknown or malformed id", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(null);
    await expect(renderPage("999")).rejects.toThrow("NEXT_NOT_FOUND");
    await expect(renderPage("12abc")).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("does not claim the match is missing during an outage", async () => {
    vi.mocked(getCachedMatchById).mockRejectedValue(new Error("upstream 503"));

    await renderPage("501");

    expect(screen.getByRole("alert")).toHaveTextContent(
      "No hemos podido cargar este partido",
    );
    const m = await generateMetadata({
      params: Promise.resolve({ matchId: "501" }),
    });
    expect(m.title).toBe("Detalles del partido - Peña Bética Escocesa");
  });
});

describe("/en/matches/[matchId]", () => {
  it("is in English and links to English pages", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({ status: "SCHEDULED" }),
    );
    await renderPage("501", EnglishMatchDetailPage);
    expect(screen.getByText("LaLiga · Matchday 18")).toBeInTheDocument();
    expect(
      screen.getByText("04/01/2027 · Kick-off time to be confirmed"),
    ).toBeInTheDocument();
    expect(screen.getByText(/We are watching it at the/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Back to matches/ }),
    ).toHaveAttribute("href", "/en/matches");
  });

  it("has English metadata and points at the Spanish page", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(match());
    const m = await generateEnglishMetadata({
      params: Promise.resolve({ matchId: "501" }),
    });
    expect(m.description).toContain("full match details");
    expect(m.alternates).toEqual({
      canonical: "/en/matches/501",
      languages: { es: "/partidos/501", en: "/en/matches/501" },
    });
  });
});

describe("/partidos/[matchId] metadata", () => {
  const meta = (id: string) =>
    generateMetadata({ params: Promise.resolve({ matchId: id }) });

  it("names the opponent and the date", async () => {
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({ homeTeam: SEVILLA, awayTeam: BETIS }),
    );
    const m = await meta("501");
    expect(m.title).toBe(
      "Real Betis vs Sevilla FC - 04/01/2027 - Peña Bética Escocesa",
    );
    expect(m.description).toContain("Sevilla FC");
  });

  it("uses the Scottish date for a late summer kick-off", async () => {
    // 00:30 on the 16th in Scotland, still the 15th in UTC.
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({ utcDate: "2027-05-15T23:30:00Z" }),
    );
    const m = await meta("501");
    expect(m.title).toContain("16/05/2027");
    expect(m.description).toContain("16/05/2027");
  });

  it("falls back for missing ids and bad match data", async () => {
    expect((await meta("abc")).title).toBe(
      "Partido no encontrado - Peña Bética Escocesa",
    );
    vi.mocked(getCachedMatchById).mockResolvedValue(null);
    expect((await meta("501")).title).toBe(
      "Partido no encontrado - Peña Bética Escocesa",
    );
    // Bad upstream data (an unparseable date) makes formatting throw.
    vi.mocked(getCachedMatchById).mockResolvedValue(
      match({ utcDate: "not a date" }),
    );
    expect((await meta("501")).title).toBe(
      "Detalles del partido - Peña Bética Escocesa",
    );
  });
});
