import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";

vi.mock("next/navigation", () => ({ usePathname: vi.fn(() => "/") }));

describe("Header", () => {
  it("shows the four sections the peña voted for, plus English", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    const links = within(nav)
      .getAllByRole("link")
      .map((a) => [a.textContent, a.getAttribute("href")]);
    expect(links).toEqual([
      ["Peña Bética EscocesaNo busques más que no hay", "/"],
      ["Partidos", "/partidos"],
      ["Clasificación", "/clasificacion"],
      ["La Peña", "/la-pena"],
      ["Historia", "/historia"],
      ["esen", "/en"],
    ]);
  });

  it("marks the current section", () => {
    vi.mocked(usePathname).mockReturnValue("/historia");
    render(<Header />);
    expect(screen.getByRole("link", { name: "Historia" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Partidos" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("opens and closes the phone menu", () => {
    vi.mocked(usePathname).mockReturnValue("/");
    render(<Header />);
    const toggle = screen.getByRole("button", {
      name: "Abrir o cerrar el menú",
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    const menu = document.getElementById("mobile-nav")!;
    // The language toggle stays outside the menu.
    expect(within(menu).queryByRole("link", { name: "English" })).toBeNull();
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/en",
    );
    fireEvent.click(within(menu).getByRole("link", { name: "La Peña" }));
    expect(document.getElementById("mobile-nav")).toBeNull();
  });

  it("switches to the same page in the other language", () => {
    vi.mocked(usePathname).mockReturnValue("/historia");
    const { unmount } = render(<Header />);
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/en/history",
    );
    unmount();
    vi.mocked(usePathname).mockReturnValue("/en/history");
    render(<Header />);
    expect(screen.getByRole("link", { name: "Español" })).toHaveAttribute(
      "href",
      "/historia",
    );
  });

  it("keeps English readers on English pages", () => {
    vi.mocked(usePathname).mockReturnValue("/en/table");
    render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    const links = within(nav)
      .getAllByRole("link")
      .map((a) => [a.textContent, a.getAttribute("href")]);
    expect(links).toEqual([
      ["Peña Bética EscocesaNo busques más que no hay", "/en"],
      ["Matches", "/en/matches"],
      ["Table", "/en/table"],
      ["The Club", "/en/club"],
      ["History", "/en/history"],
      ["esen", "/clasificacion"],
    ]);
    expect(screen.getByRole("link", { name: "Table" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
