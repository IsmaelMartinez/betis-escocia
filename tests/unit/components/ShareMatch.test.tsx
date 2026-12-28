import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ShareMatch from "@/components/match/ShareMatch";

// Mock window.location
const mockLocation = {
  href: "https://betis-escocia.com/matches/123",
};

Object.defineProperty(window, "location", {
  value: mockLocation,
  writable: true,
});

// Mock navigator.share and navigator.clipboard
const mockShare = vi.fn();
const mockCanShare = vi.fn();
const mockClipboardWriteText = vi.fn();

Object.defineProperty(navigator, "share", {
  value: mockShare,
  writable: true,
});

Object.defineProperty(navigator, "canShare", {
  value: mockCanShare,
  writable: true,
});

Object.defineProperty(navigator, "clipboard", {
  value: {
    writeText: mockClipboardWriteText,
  },
  writable: true,
});

// Mock alert
const mockAlert = vi.fn();
global.alert = mockAlert;

describe("ShareMatch", () => {
  const mockFinishedMatch = {
    id: 123,
    homeTeam: {
      id: 90,
      name: "Real Betis",
      shortName: "Betis",
      tla: "BET",
      crest: "betis.png",
    },
    awayTeam: {
      id: 456,
      name: "Sevilla FC",
      shortName: "Sevilla",
      tla: "SEV",
      crest: "sevilla.png",
    },
    status: "FINISHED" as const,
    matchday: 15,
    stage: "REGULAR_SEASON",
    lastUpdated: "2023-12-01T22:00:00Z",
    score: {
      fullTime: { home: 2, away: 1 },
      halfTime: { home: 1, away: 0 }, // Assuming some default values
      duration: "REGULAR" as const,
    },
    utcDate: "2023-12-01T20:00:00Z",
    competition: {
      id: 1,
      name: "La Liga",
      code: "PD",
      type: "LEAGUE",
      emblem: "laliga.png",
    },
    season: {
      id: 1,
      startDate: "2023-08-11",
      endDate: "2024-05-26",
      currentMatchday: 15,
    },
  };

  const mockUpcomingMatch = {
    ...mockFinishedMatch,
    status: "TIMED" as const,
    score: {
      fullTime: { home: null, away: null },
      halfTime: { home: null, away: null },
      duration: "REGULAR" as const,
    },
  };

  const mockAwayMatch = {
    ...mockFinishedMatch,
    homeTeam: {
      id: 456,
      name: "Sevilla FC",
      shortName: "Sevilla",
      tla: "SEV",
      crest: "sevilla.png",
    },
    awayTeam: {
      id: 90,
      name: "Real Betis",
      shortName: "Betis",
      tla: "BET",
      crest: "betis.png",
    },
  };

  const mockOpponent = {
    name: "Sevilla FC",
    crest: "sevilla.png",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("Basic rendering", () => {
    it("renders without crashing", () => {
      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      expect(screen.getByText("Compartir")).toBeInTheDocument();
    });

    it("is a single button", () => {
      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      expect(screen.getAllByRole("button")).toHaveLength(1);
    });
  });

  describe("Share text generation", () => {
    it("generates correct share text for finished match (home)", () => {
      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      // The component should generate: "¡Real Betis 2 - 1 Sevilla FC! 🟢⚪ Resultado del 1 de diciembre de 2023 - Peña Bética Escocesa"
      // We'll test this by triggering the clipboard fallback
      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("¡Real Betis 2 - 1 Sevilla FC!"),
      );
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Resultado del"),
      );
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Peña Bética Escocesa"),
      );
    });

    it("generates correct share text for finished match (away)", () => {
      render(<ShareMatch match={mockAwayMatch} opponent={mockOpponent} />);

      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      // For away matches, scores should be reversed to show Betis score first
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("¡Real Betis 1 - 2 Sevilla FC!"),
      );
    });

    it("generates correct share text for upcoming match", () => {
      render(<ShareMatch match={mockUpcomingMatch} opponent={mockOpponent} />);

      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Real Betis vs Sevilla FC 🟢⚪"),
      );
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("a las"),
      );
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Peña Bética Escocesa"),
      );
    });

    it("says the time is still to be confirmed for a SCHEDULED match", () => {
      render(
        <ShareMatch
          match={{ ...mockUpcomingMatch, status: "SCHEDULED" as const }}
          opponent={mockOpponent}
        />,
      );
      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);
      fireEvent.click(screen.getByText("Compartir"));
      const text = mockClipboardWriteText.mock.calls[0][0] as string;
      expect(text).toContain("(hora por confirmar)");
      expect(text).not.toContain("a las");
    });

    it("gives summer kick-offs in Scottish time", () => {
      render(
        <ShareMatch
          match={{ ...mockUpcomingMatch, utcDate: "2027-05-15T23:30:00Z" }}
          opponent={mockOpponent}
        />,
      );
      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);
      fireEvent.click(screen.getByText("Compartir"));
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("16/05/2027 a las 00:30 (hora de Escocia)"),
      );
    });

    it("includes current URL in share text", () => {
      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("https://betis-escocia.com/matches/123"),
      );
    });
  });

  describe("Primary share functionality", () => {
    it("renders share button with correct functionality", () => {
      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      const shareButton = screen.getByText("Compartir");
      expect(shareButton).toBeInTheDocument();
      expect(shareButton.tagName).toBe("BUTTON");
    });

    it("handles clipboard fallback functionality", () => {
      // Remove navigator.share to test clipboard fallback
      Object.defineProperty(navigator, "share", {
        value: undefined,
        writable: true,
      });

      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      // Button should still be clickable (async behavior tested elsewhere)
      expect(shareButton).toBeInTheDocument();
    });

    it("handles share button click", () => {
      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      const shareButton = screen.getByText("Compartir");

      // Should not throw error on click
      expect(() => fireEvent.click(shareButton)).not.toThrow();
    });
  });

  describe("Edge cases and error handling", () => {
    it("handles match with null scores", () => {
      const matchWithNullScores = {
        id: 124,
        homeTeam: {
          id: 90,
          name: "Real Betis",
          shortName: "Betis",
          tla: "BET",
          crest: "betis.png",
        },
        awayTeam: {
          id: 456,
          name: "Sevilla FC",
          shortName: "Sevilla",
          tla: "SEV",
          crest: "sevilla.png",
        },
        status: "FINISHED" as const,
        matchday: 16,
        stage: "REGULAR_SEASON",
        lastUpdated: "2023-12-02T22:00:00Z",
        score: {
          fullTime: { home: null, away: null },
          halfTime: { home: null, away: null },
          duration: "REGULAR" as const,
        },
        utcDate: "2023-12-02T20:00:00Z",
        competition: {
          id: 1,
          name: "La Liga",
          code: "PD",
          type: "LEAGUE",
          emblem: "laliga.png",
        },
        season: {
          id: 1,
          startDate: "2023-08-11",
          endDate: "2024-05-26",
          currentMatchday: 16,
        },
      };

      render(
        <ShareMatch match={matchWithNullScores} opponent={mockOpponent} />,
      );

      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      // Should treat as upcoming match when scores are null
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Real Betis vs Sevilla FC 🟢⚪"),
      );
    });

    it("handles different match statuses", () => {
      const inPlayMatch = {
        id: 125,
        homeTeam: {
          id: 90,
          name: "Real Betis",
          shortName: "Betis",
          tla: "BET",
          crest: "betis.png",
        },
        awayTeam: {
          id: 456,
          name: "Sevilla FC",
          shortName: "Sevilla",
          tla: "SEV",
          crest: "sevilla.png",
        },
        status: "IN_PLAY" as const,
        matchday: 17,
        stage: "REGULAR_SEASON",
        lastUpdated: "2023-12-03T21:00:00Z",
        score: {
          fullTime: { home: 0, away: 0 },
          halfTime: { home: 0, away: 0 },
          duration: "REGULAR" as const,
        },
        utcDate: "2023-12-03T20:00:00Z",
        competition: {
          id: 1,
          name: "La Liga",
          code: "PD",
          type: "LEAGUE",
          emblem: "laliga.png",
        },
        season: {
          id: 1,
          startDate: "2023-08-11",
          endDate: "2024-05-26",
          currentMatchday: 17,
        },
      };

      render(<ShareMatch match={inPlayMatch} opponent={mockOpponent} />);

      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      // Non-FINISHED status should be treated as upcoming
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Real Betis vs Sevilla FC 🟢⚪"),
      );
    });

    it("handles empty opponent name gracefully", () => {
      const emptyOpponent = { name: "", crest: "opponent.png" };

      render(<ShareMatch match={mockFinishedMatch} opponent={emptyOpponent} />);

      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Real Betis"),
      );
    });

    it("formats dates correctly for Spanish locale", () => {
      render(<ShareMatch match={mockFinishedMatch} opponent={mockOpponent} />);

      mockCanShare.mockReturnValue(false);
      mockClipboardWriteText.mockResolvedValue(undefined);

      const shareButton = screen.getByText("Compartir");
      fireEvent.click(shareButton);

      // Should format date in Spanish
      expect(mockClipboardWriteText).toHaveBeenCalledWith(
        expect.stringContaining("Resultado del 01/12/2023"),
      );
    });
  });
});
