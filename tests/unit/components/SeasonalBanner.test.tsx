import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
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

  it("renders nothing outside the season", () => {
    vi.useFakeTimers({ now: new Date("2027-03-01T12:00:00Z") });
    const { container } = render(<SeasonalBanner />);
    expect(container).toBeEmptyDOMElement();
  });
});
