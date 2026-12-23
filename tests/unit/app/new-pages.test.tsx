import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import LaPenaPage from "@/app/la-pena/page";
import HistoriaPage from "@/app/historia/page";
import VisitaPage from "@/app/visita/page";
import EnglishPage, { metadata as enMetadata } from "@/app/en/page";
import { LEYENDAS } from "@/data/leyendas";
import { JOAQUIN_MOMENTS } from "@/data/joaquin";

describe("/la-pena", () => {
  it("combines who we are, where we meet and how to join", () => {
    render(<LaPenaPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "La Peña",
    );
    expect(screen.getByText(/4 de diciembre de 2010/)).toBeInTheDocument();
    expect(screen.getAllByText("Polwarth Tavern").length).toBeGreaterThan(0);
    expect(
      screen.getByRole("link", { name: "Guía para visitantes" }),
    ).toHaveAttribute("href", "/visita");
    const join = document.getElementById("unete")!;
    expect(within(join).getAllByRole("listitem")).toHaveLength(3);
  });
});

describe("/historia", () => {
  it("has the peña's story, the legends and a short Joaquín section", () => {
    render(<HistoriaPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Historia",
    );
    expect(screen.getByText("2010")).toBeInTheDocument();
    const joaquin = document.getElementById("joaquin")!;
    expect(within(joaquin).getAllByRole("listitem")).toHaveLength(
      JOAQUIN_MOMENTS.length,
    );
    expect(document.getElementById("leyendas")).toBeInTheDocument();
  });

  it("filters legends by era and expands a card", () => {
    render(<HistoriaPage />);
    const legends = document.getElementById("leyendas")!;
    const all = within(legends).getByRole("button", { name: /^Todos/ });
    expect(all).toHaveAttribute("aria-pressed", "true");
    expect(
      within(legends).getAllByRole("button", { expanded: false }),
    ).toHaveLength(LEYENDAS.length);

    const era = within(legends).getByRole("button", { name: /^La Era Dorada/ });
    fireEvent.click(era);
    expect(era).toHaveAttribute("aria-pressed", "true");
    const cards = within(legends).getAllByRole("button", { expanded: false });
    expect(cards).toHaveLength(
      LEYENDAS.filter((p) => p.era === "era-dorada").length,
    );

    fireEvent.click(cards[0]);
    expect(
      within(legends).getByRole("link", { name: "Ver vídeos" }),
    ).toBeInTheDocument();
  });
});

describe("/visita", () => {
  it("answers a visitor's questions without promising what we can't", () => {
    render(<VisitaPage />);
    for (const q of [
      "¿Dónde?",
      "¿Cuándo?",
      "¿Hay que reservar o pagar?",
      "¿Puedo ir con niños?",
    ]) {
      expect(screen.getByText(q)).toBeInTheDocument();
    }
    expect(
      screen.getByText(/una hora menos que en España/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cómo llegar" })).toHaveAttribute(
      "href",
      expect.stringContaining("Polwarth+Tavern"),
    );
  });
});

describe("/en", () => {
  it("is in English, says the essentials and links back to Spanish", () => {
    const { container } = render(<EnglishPage />);
    expect(container.firstChild).toHaveAttribute("lang", "en");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Real Betis in Scotland",
    );
    expect(screen.getByText("Every Betis match")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ir a la web en español" }),
    ).toHaveAttribute("href", "/");
    expect(enMetadata.alternates?.languages).toEqual({ es: "/", en: "/en" });
    // English link text pointing at a Spanish page: hrefLang, not lang.
    const matches = screen.getByRole("link", { name: "Upcoming matches" });
    expect(matches).toHaveAttribute("hreflang", "es");
    expect(matches).not.toHaveAttribute("lang");
  });
});
