import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

vi.mock("@/components/home/NextMatchCard", () => ({
  default: () => <div data-testid="next-match" />,
}));
vi.mock("@/components/home/StandingsSnippet", () => ({
  default: () => <div data-testid="standings" />,
}));
vi.mock("next/dynamic", () => ({
  default: () => () => <div data-testid="efemerides" />,
}));

describe("Home page", () => {
  it("opens with who we are and the next match in the tartan hero", () => {
    const { container } = render(<Home />);
    const hero = container.querySelector("section.bg-tartan");
    expect(hero).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Béticos en Escocia",
    );
    // The next match is in the first section, beside the title.
    expect(hero).toContainElement(screen.getByTestId("next-match"));
    expect(screen.getByText("No busques más que no hay")).toBeInTheDocument();
  });

  it("links visitors to the guide and newcomers to La Peña", () => {
    render(<Home />);
    expect(
      screen.getByRole("link", { name: "¿Vienes de visita?" }),
    ).toHaveAttribute("href", "/visita");
    expect(
      screen.getByRole("link", { name: "Conoce la peña" }),
    ).toHaveAttribute("href", "/la-pena");
  });

  it("keeps standings, «Tal día como hoy», the join steps and photos", () => {
    render(<Home />);
    expect(screen.getByTestId("standings")).toBeInTheDocument();
    expect(screen.getByText("Tal día como hoy")).toBeInTheDocument();
    expect(screen.getByTestId("efemerides")).toBeInTheDocument();
    for (const step of ["Aparece", "Conéctate", "Disfruta"]) {
      expect(screen.getByRole("heading", { name: step })).toBeInTheDocument();
    }
    expect(
      screen.getByRole("link", { name: "Ver fotos en Instagram" }),
    ).toHaveAttribute("href", "https://www.instagram.com/rbetisescocia/");
  });

  it("uses no decorative layers", () => {
    const { container } = render(<Home />);
    for (const old of [
      ".bg-hero-fusion",
      ".bg-oro-glow",
      ".pattern-tartan-subtle",
    ]) {
      expect(container.querySelector(old)).not.toBeInTheDocument();
    }
  });
});
