import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ResultsView from "@/components/votacion/ResultsView";
import { emptyResults } from "@/lib/votacion/store";

const at = new Date("2026-12-09T20:30:00Z");

function sample() {
  const r = emptyResults();
  r.voters = 5;
  r.names = ["Ana", "Juan"];
  r.anonymous = 3;
  r.styles.tartan = 3;
  r.styles.partido = 2;
  r.domains["beticosenescocia.com"] = 2;
  r.domains["rbetisescocia.com"] = 2;
  r.items.menu4 = { si: 4, no: 1 };
  r.items.ingles = { si: 1, no: 3 };
  r.items.fotos = { si: 2, no: 2 };
  r.comments = [
    {
      id: "1",
      target: "estilo:tartan",
      name: "Ana",
      text: "¡Precioso!",
      at: 1,
    },
    { id: "2", target: "general", name: "", text: "Me gusta", at: 2 },
  ];
  return r;
}

describe("ResultsView", () => {
  it("summarises turnout, leaders and ties", () => {
    render(
      <ResultsView
        results={sample()}
        state="ok"
        closed={false}
        round="2"
        updatedAt={at}
      />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Resultados",
    );
    expect(screen.getByText(/Ronda 2/)).toBeInTheDocument();
    expect(screen.getByText(/5 personas han votado/)).toBeInTheDocument();
    expect(screen.getByText(/20:30/)).toBeInTheDocument(); // Scottish time

    const designs = screen.getByRole("region", { name: "Diseño" });
    const rows = within(designs).getAllByRole("listitem");
    expect(rows[0]).toHaveTextContent("Tartán bético");
    expect(rows[0]).toHaveTextContent("Va ganando");
    expect(rows[0]).toHaveTextContent("360%"); // count 3, then 60%
    expect(rows[1]).toHaveTextContent("Día de partido");

    // Two domains tie at 2 votes: no "Va ganando" there.
    const domains = screen.getByRole("region", { name: "Dirección web" });
    expect(within(domains).queryByText("Va ganando")).not.toBeInTheDocument();
    expect(
      screen.getByText("Dirección web que va ganando").parentElement,
    ).toHaveTextContent("Empate");
  });

  it("orders ideas by support and states each verdict in words", () => {
    render(
      <ResultsView
        results={sample()}
        state="ok"
        closed={false}
        round="2"
        updatedAt={at}
      />,
    );
    const ideas = within(screen.getByRole("region", { name: "Ideas" }))
      .getAllByRole("listitem")
      .map((li) => li.textContent);
    expect(ideas[0]).toMatch(/Menú de 7 a 4 secciones.*Sí 4.*No 1.*A favor/);
    expect(ideas.at(-1)).toMatch(/Versión en inglés.*Sí 1.*No 3.*En contra/);
    expect(ideas.find((x) => x?.includes("Fotos"))).toMatch(/Empate/);
    expect(ideas.find((x) => x?.includes("Joaquín"))).toMatch(/Sin votos/);
  });

  it("shows comments and who voted, counting those without a name", () => {
    render(
      <ResultsView
        results={sample()}
        state="ok"
        closed={true}
        round="1"
        updatedAt={at}
      />,
    );
    const comments = screen.getByRole("region", { name: "Comentarios" });
    expect(within(comments).getByText("¡Precioso!")).toBeInTheDocument();
    expect(
      within(comments).getByText("Estilo: Tartán bético"),
    ).toBeInTheDocument();
    expect(within(comments).getByText("Anónimo")).toBeInTheDocument();

    const who = screen.getByRole("region", { name: "Quién ha votado" });
    expect(within(who).getByText("Ana")).toBeInTheDocument();
    expect(within(who).getByText("Juan")).toBeInTheDocument();
    expect(
      within(who).getByText(/Y 3 personas sin nombre/),
    ).toBeInTheDocument();
    expect(screen.getByText(/votación cerrada/)).toBeInTheDocument();
  });

  it("handles no votes yet and an inactive or failing store", () => {
    const { rerender } = render(
      <ResultsView
        results={emptyResults()}
        state="unconfigured"
        closed={false}
        round="1"
        updatedAt={at}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "La votación todavía no está activa",
    );
    expect(screen.getAllByText("Todavía sin votos")).toHaveLength(2);
    expect(screen.getByText("Nadie todavía.")).toBeInTheDocument();

    rerender(
      <ResultsView
        results={emptyResults()}
        state="error"
        closed={false}
        round="1"
        updatedAt={at}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "No se pueden cargar los resultados",
    );
  });
});
