import { describe, it, expect, vi, afterEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import SeasonalBanner from "@/components/layout/SeasonalBanner";

vi.mock("next/navigation", () => ({ usePathname: vi.fn(() => "/") }));

afterEach(() => vi.useRealTimers());

describe("SeasonalBanner", () => {
  it("wishes a merry Christmas in December", () => {
    vi.useFakeTimers({ now: new Date("2026-12-24T12:00:00Z") });
    render(<SeasonalBanner />);
    expect(screen.getByRole("note")).toHaveTextContent(
      "¡Feliz Navidad, béticos!",
    );
    expect(screen.getByRole("note")).toHaveAttribute("lang", "es");
  });

  it("speaks English on /en", () => {
    vi.mocked(usePathname).mockReturnValue("/en");
    vi.useFakeTimers({ now: new Date("2026-12-31T18:00:00Z") });
    render(<SeasonalBanner />);
    expect(screen.getByRole("note")).toHaveTextContent(
      "Happy Hogmanay and a green-and-white 2027!",
    );
    expect(screen.getByRole("note")).toHaveAttribute("lang", "en");
  });

  it("switches itself off at midnight after Reyes on an open page", () => {
    vi.mocked(usePathname).mockReturnValue("/");
    vi.useFakeTimers({ now: new Date("2027-01-06T23:59:30Z") });
    render(<SeasonalBanner />);
    expect(screen.getByRole("note")).toHaveTextContent("¡Felices Reyes");
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.queryByRole("note")).toBeNull();
  });

  it("renders nothing outside the season", () => {
    vi.useFakeTimers({ now: new Date("2027-03-01T12:00:00Z") });
    const { container } = render(<SeasonalBanner />);
    expect(container).toBeEmptyDOMElement();
  });
});
