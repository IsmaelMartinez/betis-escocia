import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import LaPenaPage from "@/app/la-pena/page";
import HistoriaPage from "@/app/historia/page";
import VisitaPage from "@/app/visita/page";
import { ERAS } from "@/data/leyendas";
import { JOAQUIN_MOMENTS } from "@/data/joaquin";
import { CHAPTERS } from "@/data/pena-historia";

describe("/la-pena", () => {
  it("combines who we are, where we meet and how to join", () => {
    render(<LaPenaPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "La Peña",
    );
    // The founding story is told once, on Historia.
    expect(
      screen.getByRole("link", { name: /Cómo empezó todo/ }),
    ).toHaveAttribute("href", "/historia");
    expect(screen.getAllByText("Polwarth Tavern").length).toBeGreaterThan(0);
    expect(
      screen.getByRole("link", { name: "Guía para visitantes" }),
    ).toHaveAttribute("href", "/visita");
    const join = document.getElementById("unete")!;
    expect(within(join).getAllByRole("listitem")).toHaveLength(3);
  });
});

describe("/historia", () => {
  it("tells the peña's story, chapter by chapter", () => {
    render(<HistoriaPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Historia",
    );
    expect(screen.getByText(/4 de diciembre de 2010/)).toBeInTheDocument();
    for (const { title } of CHAPTERS) {
      expect(
        screen.getByRole("heading", { level: 2, name: title.es }),
      ).toBeInTheDocument();
    }
  });

  it("keeps the legends and Joaquín closed until asked for", () => {
    render(<HistoriaPage />);
    for (const id of ["leyendas", "joaquin"]) {
      // The id must be inside the <details>: that is what makes browsers open
      // it for /historia#leyendas and /historia#joaquin.
      const details = document.getElementById(id)!.closest("details");
      expect(details).not.toBeNull();
      expect(details).not.toHaveAttribute("open");
    }
    const joaquin = document.getElementById("joaquin")!;
    expect(within(joaquin).getAllByRole("listitem")).toHaveLength(
      JOAQUIN_MOMENTS.length,
    );
  });

  it("lists every legend once, with a link to videos", () => {
    render(<HistoriaPage />);
    const legends = document.getElementById("leyendas")!;
    const names = ERAS.flatMap((e) => e.players.map((p) => p.name));
    expect(new Set(names).size).toBe(names.length);
    for (const name of names) {
      expect(within(legends).getByRole("link", { name })).toHaveAttribute(
        "href",
        expect.stringContaining("youtube.com"),
      );
    }
    expect(within(legends).queryByRole("button")).toBeNull();
  });
});

describe("/visita", () => {
  it("answers a visitor's questions without promising what we can't", () => {
    render(<VisitaPage />);
    for (const q of [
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
