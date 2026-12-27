import { describe, it, expect, vi, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import SeasonalBanner from "@/components/layout/SeasonalBanner";
import { OFF_FOR_MS, setEffects } from "@/lib/festiveEffects";

vi.mock("next/navigation", () => ({ usePathname: vi.fn(() => "/") }));

vi.mock("@/components/layout/FestiveEffects", () => ({
  default: ({ fireworks }: { fireworks: boolean }) => (
    <div data-testid="effects">{fireworks ? "snow+fireworks" : "snow"}</div>
  ),
}));

afterEach(() => {
  setEffects(true);
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("SeasonalBanner", () => {
  it("wishes a merry Christmas in December", () => {
    vi.useFakeTimers({ now: new Date("2026-12-24T12:00:00Z") });
    render(<SeasonalBanner />);
    expect(screen.getByRole("note")).toHaveTextContent(
      "¡Feliz Navidad, béticos!",
    );
    expect(screen.getByRole("note").closest("[lang]")).toHaveAttribute(
      "lang",
      "es",
    );
  });

  it("speaks English on /en", () => {
    vi.mocked(usePathname).mockReturnValue("/en");
    vi.useFakeTimers({ now: new Date("2026-12-31T18:00:00Z") });
    render(<SeasonalBanner />);
    expect(screen.getByRole("note")).toHaveTextContent(
      "Happy Hogmanay and a green-and-white 2027!",
    );
    expect(screen.getByRole("note").closest("[lang]")).toHaveAttribute(
      "lang",
      "en",
    );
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

  it("snows at Christmas and adds fireworks only on Hogmanay", () => {
    vi.mocked(usePathname).mockReturnValue("/");
    vi.useFakeTimers({ now: new Date("2026-12-28T12:00:00Z") });
    const { unmount } = render(<SeasonalBanner />);
    expect(screen.getByTestId("effects")).toHaveTextContent(/^snow$/);
    unmount();

    vi.setSystemTime(new Date("2026-12-31T20:00:00Z"));
    render(<SeasonalBanner />);
    expect(screen.getByTestId("effects")).toHaveTextContent("snow+fireworks");
    expect(
      screen.getByRole("button", { name: "Quitar los efectos" }),
    ).toBeInTheDocument();
  });

  it("switches the snow off for two days, and back on", () => {
    vi.useFakeTimers({ now: new Date("2026-12-27T12:00:00Z") });
    const { unmount } = render(<SeasonalBanner />);
    fireEvent.click(screen.getByRole("button", { name: "Quitar la nieve" }));
    expect(screen.queryByTestId("effects")).toBeNull();
    expect(screen.getByRole("note")).toBeInTheDocument();
    unmount();

    // Still off on the next visit, a day later.
    vi.setSystemTime(Date.now() + OFF_FOR_MS / 2);
    const second = render(<SeasonalBanner />);
    expect(screen.queryByTestId("effects")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Que nieve" }));
    expect(screen.getByTestId("effects")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Quitar la nieve" }));
    second.unmount();

    vi.setSystemTime(Date.now() + OFF_FOR_MS);
    render(<SeasonalBanner />);
    expect(screen.getByTestId("effects")).toBeInTheDocument();
  });

  it("brings the snow back on an open page when the two days run out", () => {
    vi.useFakeTimers({ now: new Date("2026-12-27T12:00:00Z") });
    render(<SeasonalBanner />);
    fireEvent.click(screen.getByRole("button", { name: "Quitar la nieve" }));
    act(() => {
      vi.advanceTimersByTime(OFF_FOR_MS - 60_000);
    });
    expect(screen.queryByTestId("effects")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(120_000);
    });
    expect(screen.getByTestId("effects")).toBeInTheDocument();
  });

  it("follows another tab that switches the snow back on", () => {
    vi.useFakeTimers({ now: new Date("2026-12-27T12:00:00Z") });
    render(<SeasonalBanner />);
    fireEvent.click(screen.getByRole("button", { name: "Quitar la nieve" }));
    act(() => {
      localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage"));
    });
    expect(screen.getByTestId("effects")).toBeInTheDocument();
  });

  it("still switches off when the browser blocks storage", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", {
      getItem: blocked,
      setItem: blocked,
      removeItem: blocked,
    });
    vi.useFakeTimers({ now: new Date("2026-12-27T12:00:00Z") });
    render(<SeasonalBanner />);
    fireEvent.click(screen.getByRole("button", { name: "Quitar la nieve" }));
    expect(screen.queryByTestId("effects")).toBeNull();
  });

  it("shows no effects or button when the device asks for reduced motion", () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    vi.useFakeTimers({ now: new Date("2026-12-27T12:00:00Z") });
    render(<SeasonalBanner />);
    expect(screen.getByRole("note")).toBeInTheDocument();
    expect(screen.queryByTestId("effects")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
