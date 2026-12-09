import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import VotacionClient from "@/components/votacion/VotacionClient";
import { emptyResults } from "@/lib/votacion/store";
import { STYLE_OPTIONS } from "@/lib/votacion/options";

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  });
}

function readyReply(overrides: Record<string, unknown> = {}) {
  return {
    success: true,
    configured: true,
    closed: false,
    results: emptyResults(),
    mine: null,
    ...overrides,
  };
}

describe("VotacionClient", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the proposals read-only when voting is not set up yet", async () => {
    fetchMock.mockReturnValueOnce(
      jsonResponse({ success: true, configured: false }),
    );
    render(<VotacionClient />);

    expect(
      await screen.findByText(/La votación todavía no está activa/),
    ).toBeInTheDocument();
    expect(screen.getByText("Día de partido")).toBeInTheDocument();
    expect(screen.getByText("La de siempre, renovada")).toBeInTheDocument();
    expect(screen.getAllByText(".scot")).toHaveLength(2);
    expect(screen.getByText("Tartán bético")).toBeInTheDocument();
    const buttons = STYLE_OPTIONS.map((o) =>
      screen.getByRole("button", { name: `Votar ${o.name}` }),
    );
    expect(buttons).toHaveLength(5);
    buttons.forEach((b) => expect(b).toBeDisabled());
    expect(
      screen.getByRole("button", { name: "Votar beticosenescocia.scot" }),
    ).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Sí: Versión en inglés" }),
    ).toBeDisabled();
    // Previews stay reachable even before voting opens.
    expect(
      screen.getByRole("link", {
        name: "Ver la portada completa: Tartán bético",
      }),
    ).toHaveAttribute("href", "/votacion/estilos/tartan");
  });

  it("lets visitors try each design on the page before voting", async () => {
    fetchMock.mockReturnValueOnce(
      jsonResponse({ success: true, configured: false }),
    );
    const { container } = render(<VotacionClient />);
    const root = container.querySelector("[data-vtheme]")!;
    expect(root).toHaveAttribute("data-vtheme", "base");

    const tryTartan = await screen.findByRole("button", {
      name: "Probar el estilo Tartán bético en esta página",
    });
    // Trying works even while voting is not open yet.
    expect(tryTartan).toBeEnabled();
    fireEvent.click(tryTartan);
    expect(root).toHaveAttribute("data-vtheme", "tartan");
    expect(tryTartan).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(/Estás viendo esta página con el estilo/),
    ).toHaveTextContent("Tartán bético.");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Probar el estilo Día de partido en esta página",
      }),
    );
    expect(root).toHaveAttribute("data-vtheme", "partido");

    fireEvent.click(
      screen.getByRole("button", { name: "Ver la página original" }),
    );
    expect(root).toHaveAttribute("data-vtheme", "base");
    expect(
      screen.queryByText(/Estás viendo esta página con el estilo/),
    ).not.toBeInTheDocument();
  });

  it("wears the design the visitor voted for", async () => {
    fetchMock.mockReturnValueOnce(
      jsonResponse(
        readyReply({
          mine: { name: "", style: "limpio", domain: null, items: {} },
        }),
      ),
    );
    const { container } = render(<VotacionClient />);
    await screen.findByRole("button", { name: "Tu voto: Verdiblanco limpio" });
    expect(container.querySelector("[data-vtheme]")).toHaveAttribute(
      "data-vtheme",
      "limpio",
    );
    expect(
      screen.getByText(/Estás viendo esta página con el estilo/),
    ).toHaveTextContent("(tu voto).");
  });

  it("lets voters undo any choice", async () => {
    fetchMock.mockReturnValueOnce(
      jsonResponse(
        readyReply({
          mine: {
            name: "",
            style: "tartan",
            domain: "rbetisescocia.com",
            items: { menu4: 1 },
          },
        }),
      ),
    );
    render(<VotacionClient />);
    await screen.findByRole("button", { name: "Tu voto: Tartán bético" });
    fetchMock.mockReturnValue(jsonResponse(readyReply()));

    // Design: a visible "Quitar" next to the vote.
    fireEvent.click(
      screen.getByRole("button", { name: "Quitar mi voto: Tartán bético" }),
    );
    expect(
      screen.getByRole("button", { name: "Votar Tartán bético" }),
    ).toHaveAttribute("aria-pressed", "false");

    // Domain: same.
    fireEvent.click(
      screen.getByRole("button", {
        name: "Quitar mi voto: rbetisescocia.com",
      }),
    );
    expect(
      screen.getByRole("button", { name: "Votar rbetisescocia.com" }),
    ).toHaveAttribute("aria-pressed", "false");

    // Idea: the active pill shows ✕ and tapping it again removes it.
    const yes = screen.getByRole("button", {
      name: "Sí: Menú de 7 a 4 secciones",
    });
    expect(yes).toHaveTextContent("✕");
    fireEvent.click(yes);
    expect(yes).toHaveAttribute("aria-pressed", "false");
    expect(yes).not.toHaveTextContent("✕");

    expect(await screen.findByText("Voto quitado")).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).ballot).toEqual({
      name: "",
      style: null,
      domain: null,
      items: {},
    });
  });

  it("clears all of a voter's choices at once", async () => {
    fetchMock.mockReturnValueOnce(
      jsonResponse(
        readyReply({
          mine: {
            name: "",
            style: "album",
            domain: "beticosenescocia.com",
            items: { ingles: -1, fotos: 1 },
          },
        }),
      ),
    );
    render(<VotacionClient />);
    const clear = await screen.findByRole("button", {
      name: "Borrar mis votos",
    });
    fetchMock.mockReturnValue(jsonResponse(readyReply()));
    fireEvent.click(clear);

    expect(screen.queryAllByRole("button", { pressed: true })).toHaveLength(0);
    expect(
      screen.queryByRole("button", { name: "Borrar mis votos" }),
    ).not.toBeInTheDocument();
    expect(
      await screen.findByText("Tus votos se han borrado"),
    ).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).ballot).toEqual({
      name: "",
      style: null,
      domain: null,
      items: {},
    });
  });

  it("sends a vote still waiting to save when the page is left", async () => {
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply()));
    const { unmount } = render(<VotacionClient />);
    const vote = await screen.findByRole("button", {
      name: "Votar Tartán bético",
    });
    await waitFor(() => expect(vote).toBeEnabled());
    fetchMock.mockReturnValue(jsonResponse(readyReply()));

    fireEvent.click(vote);
    // Leave (e.g. "Ver resultados") before the 400 ms debounce fires.
    unmount();

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const [, init] = fetchMock.mock.calls[1];
    expect(init.keepalive).toBe(true);
    expect(JSON.parse(init.body)).toEqual({
      type: "ballot",
      ballot: { name: "", style: "tartan", domain: null, items: {} },
    });
  });

  it("shows an error when results cannot load", async () => {
    fetchMock.mockReturnValueOnce(jsonResponse({ success: false }, 503));
    render(<VotacionClient />);
    expect(
      await screen.findByText(/No se pueden cargar los votos/),
    ).toBeInTheDocument();
  });

  it("restores the voter's ballot and shows counts", async () => {
    const results = emptyResults();
    results.voters = 3;
    results.styles.album = 2;
    results.domains["rbetisescocia.com"] = 1;
    fetchMock.mockReturnValueOnce(
      jsonResponse(
        readyReply({
          results,
          mine: { name: "", style: "album", domain: null, items: { menu4: 1 } },
        }),
      ),
    );
    render(<VotacionClient />);

    expect(
      await screen.findByText("3 personas han votado."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Tu voto: Álbum de la peña" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Va ganando")).toHaveLength(2);
  });

  it("sends the ballot with the stored name after a vote", async () => {
    window.localStorage.setItem("votacion_nombre", "Ana");
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply()));
    render(<VotacionClient />);

    const first = await screen.findByRole("button", {
      name: "Votar Día de partido",
    });
    await waitFor(() => expect(first).toBeEnabled());

    const updated = emptyResults();
    updated.voters = 1;
    updated.styles.partido = 1;
    fetchMock.mockReturnValueOnce(
      jsonResponse(readyReply({ results: updated })),
    );
    fireEvent.click(first);

    expect(first).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const [, init] = fetchMock.mock.calls[1];
    expect(JSON.parse(init.body)).toEqual({
      type: "ballot",
      ballot: { name: "Ana", style: "partido", domain: null, items: {} },
    });
    expect(await screen.findByText("1 persona ha votado.")).toBeInTheDocument();
  });

  it("tells screen readers each idea's vote counts", async () => {
    const results = emptyResults();
    results.items.ingles = { si: 3, no: 1 };
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply({ results })));
    render(<VotacionClient />);
    const yes = await screen.findByRole("button", {
      name: "Sí: Versión en inglés",
    });
    await waitFor(() =>
      expect(yes).toHaveAccessibleDescription("3 votos a favor"),
    );
    expect(
      screen.getByRole("button", { name: "No: Versión en inglés" }),
    ).toHaveAccessibleDescription("1 voto en contra");
  });

  it("toggles yes/no on an idea", async () => {
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply()));
    render(<VotacionClient />);
    const yes = await screen.findByRole("button", {
      name: "Sí: Menú de 7 a 4 secciones",
    });
    await waitFor(() => expect(yes).toBeEnabled());

    fetchMock.mockReturnValue(jsonResponse(readyReply()));
    fireEvent.click(yes);
    expect(yes).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(yes);
    expect(yes).toHaveAttribute("aria-pressed", "false");
  });

  it("posts a comment and shows the server's list", async () => {
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply()));
    render(<VotacionClient />);
    expect(
      await screen.findByText("Nadie ha comentado todavía."),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Comentario"), {
      target: { value: "Me gusta la renovada" },
    });
    const withComment = emptyResults();
    withComment.comments = [
      {
        id: "1",
        target: "general",
        name: "",
        text: "Me gusta la renovada",
        at: Date.now(),
      },
    ];
    fetchMock.mockReturnValueOnce(
      jsonResponse(readyReply({ results: withComment })),
    );
    fireEvent.click(screen.getByRole("button", { name: "Publicar" }));

    expect(await screen.findByText("Me gusta la renovada")).toBeInTheDocument();
    expect(screen.getByText("Anónimo")).toBeInTheDocument();
    const body = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(body).toEqual({
      type: "comment",
      comment: {
        name: "",
        target: "general",
        text: "Me gusta la renovada",
        website: "",
      },
    });
  });

  it("shows the server's message when a save is refused", async () => {
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply()));
    render(<VotacionClient />);
    const first = await screen.findByRole("button", {
      name: "Votar beticosenescocia.com",
    });
    await waitFor(() => expect(first).toBeEnabled());

    fetchMock.mockReturnValueOnce(
      jsonResponse({ success: false, error: "La votación está cerrada" }, 403),
    );
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-pressed", "true");
    expect(
      await screen.findAllByText("La votación está cerrada"),
    ).not.toHaveLength(0);
    // The unsaved choice is rolled back to what the server has.
    await waitFor(() => expect(first).toHaveAttribute("aria-pressed", "false"));
  });

  it("rolls back to the last saved ballot when a later save fails", async () => {
    fetchMock.mockReturnValueOnce(
      jsonResponse(
        readyReply({
          mine: { name: "", style: "album", domain: null, items: {} },
        }),
      ),
    );
    render(<VotacionClient />);
    const saved = await screen.findByRole("button", {
      name: "Tu voto: Álbum de la peña",
    });
    const partido = screen.getByRole("button", {
      name: "Votar Día de partido",
    });

    fetchMock.mockReturnValueOnce(Promise.reject(new Error("offline")));
    fireEvent.click(partido);
    expect(partido).toHaveAttribute("aria-pressed", "true");

    expect(
      await screen.findByText(
        "No se ha podido guardar. Comprueba la conexión.",
      ),
    ).toBeInTheDocument();
    await waitFor(() => expect(saved).toHaveAttribute("aria-pressed", "true"));
    expect(partido).toHaveAttribute("aria-pressed", "false");
  });
});
