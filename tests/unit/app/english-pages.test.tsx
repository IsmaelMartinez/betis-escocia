import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";
import HomePage, { metadata } from "@/app/en/page";
import MatchesPage from "@/app/en/matches/page";
import ClubPage from "@/app/en/club/page";
import HistoryPage from "@/app/en/history/page";
import VisitPage from "@/app/en/visit/page";
import NotFound from "@/app/en/not-found";
import Layout from "@/components/layout/Layout";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

const team = (id: number, shortName: string) => ({
  id,
  name: shortName,
  shortName,
  tla: shortName.slice(0, 3),
  crest: "/crest.png",
});

const match = (id: number, status: string) => ({
  id,
  utcDate: "2099-01-17T20:00:00Z",
  status,
  matchday: 20,
  homeTeam: team(90, "Real Betis"),
  awayTeam: team(559, "Sevilla FC"),
  competition: { id: 2014, name: "Primera Division" },
  score: { fullTime: { home: null, away: null } },
});

const row = (position: number, id: number) => ({
  position,
  team: team(id, `Team ${id}`),
  points: 30,
  playedGames: 17,
  won: 9,
  draw: 3,
  lost: 5,
  goalDifference: 4,
  form: "W,D,L",
});

const efemeride = {
  year: 1935,
  title: "Betis win the league",
  description: "A very serious narrator says so.",
  category: "titulo",
};

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => ({
      ok: true,
      json: async () => {
        if (url.includes("efemerides")) return [efemeride];
        return url.includes("standings")
          ? { standings: { table: [row(4, 1), row(5, 90), row(6, 2)] } }
          : { matches: [match(1, "TIMED"), match(2, "SCHEDULED")] };
      },
    })),
  );
});

/** Common Spanish words that mean a text was left untranslated. */
const SPANISH =
  /\b(el|los|las|una|para|con|del|partidos?|clasificación|jornada|puntos|próximos?|ver|desde|más)\b/i;

/** Everything readable on the page, minus what is Spanish on purpose. */
function englishText(root: HTMLElement): string {
  const copy = root.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[lang="es"]').forEach((el) => el.remove());
  const labels = [...copy.querySelectorAll("[aria-label], [title]")].map(
    (el) =>
      `${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("title") ?? ""}`,
  );
  const texts: string[] = [];
  const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) texts.push(walker.currentNode.textContent ?? "");
  return (
    [...texts, ...labels]
      .join(" | ")
      // Proper names that stay in Spanish.
      .replace(/Copa del Rey|El Hormiguero|Béticos en Escocia/g, "")
      .replace(/Viva er Betis manque pierda/g, "")
  );
}

const PAGES: [string, string, ComponentType, string][] = [
  ["/en", "/", HomePage, "Real Betis in Scotland"],
  ["/en/matches", "/partidos", MatchesPage, "Matches"],
  ["/en/club", "/la-pena", ClubPage, "The Club"],
  ["/en/history", "/historia", HistoryPage, "History"],
  ["/en/visit", "/visita", VisitPage, "Visiting Edinburgh?"],
];

describe("English pages", () => {
  it.each(PAGES)(
    "%s is fully in English and only leaves it through the switch",
    async (path, spanishPath, Page, heading) => {
      vi.mocked(usePathname).mockReturnValue(path);
      const { container } = render(
        <Layout>
          <Page />
        </Layout>,
      );
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        heading,
      );
      if (path === "/en" || path === "/en/matches") {
        await waitFor(() =>
          expect(container.textContent).toMatch(/TBC|to be confirmed/),
        );
      }
      if (path === "/en") {
        await waitFor(() => expect(container.textContent).toMatch(/30/));
      }
      expect(englishText(container)).not.toMatch(SPANISH);
      expect(document.documentElement.lang).toBe("en");

      const internal = [
        ...container.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'),
      ];
      for (const a of internal) {
        const href = a.getAttribute("href")!;
        if (a.hreflang === "es") expect(href).toBe(spanishPath);
        else expect(href).toMatch(/^\/en(\/|$)/);
      }
    },
  );

  it("shows the 404 page in English", () => {
    vi.mocked(usePathname).mockReturnValue("/en/nope");
    render(<NotFound />);
    expect(screen.getByText("Page not found")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/en");
  });

  it("links the two versions for search engines", () => {
    expect(metadata.alternates).toEqual({
      canonical: "/en",
      languages: { es: "/", en: "/en" },
    });
  });
});
