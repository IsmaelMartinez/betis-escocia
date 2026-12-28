import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import MatchesPage from "@/app/partidos/page";

// Mock the child components
vi.mock("@/components/ErrorBoundary", () => ({
  ApiErrorBoundary: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="api-error-boundary">{children}</div>
  ),
}));

vi.mock("@/components/match/AllMatches", () => ({
  default: () => <div data-testid="all-matches">All Matches Component</div>,
}));

describe("MatchesPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Basic rendering", () => {
    it("should render the main heading", () => {
      render(<MatchesPage />);

      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent("Partidos");
    });

    it("should render hero section with heading", () => {
      render(<MatchesPage />);

      expect(screen.getByText("Partidos")).toBeInTheDocument();
    });

    it("should render main components", () => {
      render(<MatchesPage />);

      expect(screen.getByTestId("api-error-boundary")).toBeInTheDocument();
      expect(screen.getByTestId("all-matches")).toBeInTheDocument();
    });
  });

  describe("Layout structure", () => {
    it("should wrap AllMatches in ApiErrorBoundary", () => {
      render(<MatchesPage />);

      const errorBoundary = screen.getByTestId("api-error-boundary");
      const matchesComponent = screen.getByTestId("all-matches");

      expect(errorBoundary).toContainElement(matchesComponent);
    });
  });

  describe("Design system consistency", () => {
    it("uses the Tartán bético frame and no decorative layers", () => {
      const { container } = render(<MatchesPage />);

      expect(container.querySelector(".bg-tartan")).toBeInTheDocument();
      for (const old of [
        ".bg-hero-fusion",
        ".pattern-tartan-navy",
        ".pattern-verdiblanco-subtle",
        ".pattern-tartan-subtle",
        ".bg-oro-glow",
      ]) {
        expect(container.querySelector(old)).not.toBeInTheDocument();
      }
    });

    it("should use typography system classes", () => {
      render(<MatchesPage />);

      const heading = screen.getByText("Partidos");
      expect(heading).toHaveClass("font-display");
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading hierarchy", () => {
      render(<MatchesPage />);

      const mainHeading = screen.getByRole("heading", { level: 1 });
      expect(mainHeading).toHaveTextContent("Partidos");

      const headings = screen.getAllByRole("heading");
      expect(headings.length).toBeGreaterThan(0);
    });
  });
});
