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
      ["EN", "/en"],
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
    render(<Header />);
    const toggle = screen.getByRole("button", {
      name: "Abrir o cerrar el menú",
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    const menu = document.getElementById("mobile-nav")!;
    expect(
      within(menu).getByRole("link", { name: "In English" }),
    ).toHaveAttribute("href", "/en");
    fireEvent.click(within(menu).getByRole("link", { name: "La Peña" }));
    expect(document.getElementById("mobile-nav")).toBeNull();
  });
});
