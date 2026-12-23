import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import NextMatchCard from "@/components/home/NextMatchCard";
import StandingsSnippet from "@/components/home/StandingsSnippet";

const fetchMock = vi.fn();
const ok = (body: unknown) =>
  Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) });

const team = (id: number, name: string) => ({ id, name, shortName: name });
const BETIS = team(90, "Real Betis");
const match = (
  id: number,
  utcDate: string,
  homeTeam: ReturnType<typeof team>,
  awayTeam: ReturnType<typeof team>,
  status = "TIMED",
) => ({
  id,
  utcDate,
  status,
  homeTeam,
  awayTeam,
  competition: { id: 2014, name: "Primera División" },
});

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockReset();
});
afterEach(() => vi.unstubAllGlobals());

describe("NextMatchCard", () => {
  it("shows the next match in Scottish time, with directions and a share link", async () => {
    fetchMock.mockReturnValueOnce(
      ok({
        matches: [
          match(1, "2026-12-27T20:00:00Z", BETIS, team(559, "Sevilla FC")),
          match(2, "2027-01-03T15:15:00Z", team(298, "Girona FC"), BETIS),
          match(3, "2027-01-10T17:30:00Z", BETIS, team(95, "Valencia CF")),
        ],
      }),
    );
    render(<NextMatchCard />);
    expect(
      await screen.findByText("Real Betis – Sevilla FC"),
    ).toBeInTheDocument();
    // 20:00 UTC on 27 December is 20:00 in Edinburgh (GMT).
    expect(
      screen.getByText(/domingo, 27 de diciembre, 20:00/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Polwarth Tavern.*en casa/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cómo llegar" })).toHaveAttribute(
      "href",
      expect.stringContaining("maps.google.com"),
    );
    const share = screen.getByRole("link", { name: "Compartir por WhatsApp" });
    expect(decodeURIComponent(share.getAttribute("href")!)).toContain(
      "Real Betis – Sevilla FC",
    );
    expect(screen.getByText("Girona FC – Real Betis")).toBeInTheDocument();
    // Without live=true the route answers from (empty) local data.
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/matches?type=upcoming&live=true",
    );
  });

  it("says the time is to be confirmed when LaLiga has not set it", async () => {
    fetchMock.mockReturnValueOnce(
      ok({
        matches: [
          match(
            1,
            "2027-01-17T00:00:00Z",
            BETIS,
            team(559, "Deportivo"),
            "SCHEDULED",
          ),
          match(
            2,
            "2027-01-24T00:00:00Z",
            team(86, "Real Madrid"),
            BETIS,
            "SCHEDULED",
          ),
        ],
      }),
    );
    render(<NextMatchCard />);
    expect(
      await screen.findByText("domingo, 17 de enero, hora por confirmar"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("dom, 24 ene, hora por confirmar"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/00:00/)).toBeNull();
    const share = screen.getByRole("link", { name: "Compartir por WhatsApp" });
    expect(decodeURIComponent(share.getAttribute("href")!)).toContain(
      "(hora por confirmar)",
    );
  });

  it("says so when there is no match or the data fails", async () => {
    fetchMock.mockReturnValueOnce(ok({ matches: [] }));
    const { unmount } = render(<NextMatchCard />);
    expect(
      await screen.findByText(/No hay partidos programados/),
    ).toBeInTheDocument();
    unmount();

    fetchMock.mockReturnValueOnce(
      Promise.resolve({
        ok: false,
        status: 503,
        json: () => Promise.resolve({}),
      }),
    );
    render(<NextMatchCard />);
    expect(
      await screen.findByText(/No podemos cargar los partidos/),
    ).toBeInTheDocument();
  });
});

describe("StandingsSnippet", () => {
  const row = (position: number, id: number, name: string, points: number) => ({
    position,
    points,
    team: { id, name, shortName: name },
  });

  it("shows Betis with two teams above and below", async () => {
    fetchMock.mockReturnValueOnce(
      ok({
        success: true,
        data: {
          standings: {
            table: [
              row(1, 1, "A", 40),
              row(2, 2, "B", 38),
              row(3, 3, "C", 35),
              row(4, 4, "D", 33),
              row(5, 90, "Real Betis", 30),
              row(6, 6, "F", 28),
              row(7, 7, "G", 27),
              row(8, 8, "H", 25),
            ],
          },
        },
      }),
    );
    render(<StandingsSnippet />);
    expect(await screen.findByText("Real Betis")).toBeInTheDocument();
    const teams = screen
      .getAllByRole("row")
      .slice(1)
      .map((r) => r.textContent);
    expect(teams).toEqual(["3C35", "4D33", "5Real Betis30", "6F28", "7G27"]);
    expect(
      screen.getByRole("link", { name: "Clasificación completa →" }),
    ).toHaveAttribute("href", "/clasificacion");
  });

  it("says so when the table is unavailable", async () => {
    fetchMock.mockReturnValueOnce(Promise.reject(new Error("down")));
    render(<StandingsSnippet />);
    expect(await screen.findByText(/no está disponible/)).toBeInTheDocument();
  });
});
