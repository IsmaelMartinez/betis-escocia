import { afterEach, describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import BetisEfemerides from "@/components/widgets/BetisEfemerides";

const fetchMock = vi.fn();

function respondWith(efemerides: unknown[]) {
  fetchMock.mockResolvedValue(Response.json(efemerides));
}

/** Renders and waits for the fetched card. */
async function renderCard() {
  const result = render(<BetisEfemerides />);
  await screen.findByRole("region");
  return result;
}

describe("BetisEfemerides", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2024, 1, 29, 12) });
    vi.stubGlobal("fetch", fetchMock);
    respondWith([
      {
        year: 1935,
        title: "El Betis campeón de Liga",
        description: "EL BETIS CAMPEÓN DE LIGA. Hazaña irrepetible.",
        category: "titulo",
      },
    ]);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("Loading", () => {
    it("asks for the visitor's day and keeps the space meanwhile", async () => {
      const { container } = render(<BetisEfemerides />);

      expect(
        container.querySelector(".animate-pulse.h-48"),
      ).toBeInTheDocument();
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/efemerides/es/02-29",
        expect.anything(),
      );
      await screen.findByRole("region");
    });

    it.each([
      ["the request fails", () => Promise.reject(new Error("offline"))],
      ["the day is not found", async () => new Response("", { status: 404 })],
    ])("renders nothing when %s", async (_, response) => {
      fetchMock.mockImplementation(response);
      const { container } = render(<BetisEfemerides />);

      await waitFor(() => expect(container).toBeEmptyDOMElement());
    });
  });

  describe("Basic rendering", () => {
    it("renders the component with efemérides content", async () => {
      await renderCard();

      expect(screen.getByText("El Betis campeón de Liga")).toBeInTheDocument();
      expect(
        screen.getByText("EL BETIS CAMPEÓN DE LIGA. Hazaña irrepetible."),
      ).toBeInTheDocument();
    });

    it("renders the category badge", async () => {
      await renderCard();

      expect(screen.getByText("Título")).toBeInTheDocument();
    });

    it("renders the year when present", async () => {
      await renderCard();

      expect(screen.getByText("1935")).toBeInTheDocument();
    });

    it("renders the header section", async () => {
      await renderCard();

      expect(screen.getByText("Tal día como hoy")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has an accessible region role", async () => {
      await renderCard();

      const region = screen.getByRole("region");
      expect(region).toHaveAttribute(
        "aria-label",
        "Tal día como hoy en la historia del Betis y de Escocia",
      );
    });

    it("renders category emoji as decorative", async () => {
      const { container } = await renderCard();

      const emojiSpan = container.querySelector('[aria-hidden="true"]');
      expect(emojiSpan).toBeInTheDocument();
    });
  });

  describe("Multiple efemérides", () => {
    it("renders multiple events for the same day", async () => {
      respondWith([
        {
          year: 2005,
          title: "Copa del Rey primer título",
          description: "Victoria memorable.",
          category: "titulo",
        },
        {
          year: 2022,
          title: "Copa del Rey segundo título",
          description: "Penaltis históricos.",
          category: "titulo",
        },
      ]);

      await renderCard();

      expect(
        screen.getByText("Copa del Rey primer título"),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Copa del Rey segundo título"),
      ).toBeInTheDocument();
    });
  });

  describe("Entries without a year", () => {
    it("does not render year 0", async () => {
      respondWith([
        {
          year: 0,
          title: "Día de reflexión bética",
          description: "No consta ninguna efeméride oficial para hoy.",
          category: "anecdota",
        },
      ]);

      await renderCard();

      expect(screen.getByText("Día de reflexión bética")).toBeInTheDocument();
      expect(screen.queryByText("0")).not.toBeInTheDocument();
    });
  });

  describe("Visual design", () => {
    it("uses branded color classes", async () => {
      const { container } = await renderCard();

      const root = container.firstChild as HTMLElement;
      expect(root).toHaveClass("rounded-2xl", "shadow-xl");
    });

    it("has the tartan green header and no pattern corners", async () => {
      const { container } = await renderCard();

      expect(container.querySelector(".bg-tartan-green")).toBeInTheDocument();
      expect(
        container.querySelector(".pattern-verdiblanco-diagonal-subtle"),
      ).not.toBeInTheDocument();
    });
  });
});
