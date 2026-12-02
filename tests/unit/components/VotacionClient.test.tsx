import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import VotacionClient from "@/components/votacion/VotacionClient";
import { emptyResults } from "@/lib/votacion/store";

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
    const buttons = screen.getAllByRole("button", {
      name: "Votar este estilo",
    });
    expect(buttons).toHaveLength(4);
    buttons.forEach((b) => expect(b).toBeDisabled());
    // Previews stay reachable even before voting opens.
    expect(
      screen.getAllByRole("link", { name: "Ver la portada completa →" })[0],
    ).toHaveAttribute("href", "/votacion/estilos/partido");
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
      screen.getByRole("button", { name: "✓ Tu voto" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Va ganando")).toHaveLength(2);
  });

  it("sends the ballot with the stored name after a vote", async () => {
    window.localStorage.setItem("votacion_nombre", "Ana");
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply()));
    render(<VotacionClient />);

    const [first] = await screen.findAllByRole("button", {
      name: "Votar este estilo",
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

  it("toggles yes/no on an idea", async () => {
    fetchMock.mockReturnValueOnce(jsonResponse(readyReply()));
    render(<VotacionClient />);
    const yes = (await screen.findAllByRole("button", { name: /^Sí/ }))[0];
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
    fireEvent.click(
      screen.getByRole("button", { name: "Publicar comentario" }),
    );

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
    const [first] = await screen.findAllByRole("button", {
      name: "Votar este dominio",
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
    const saved = await screen.findByRole("button", { name: "✓ Tu voto" });
    const [partido] = screen.getAllByRole("button", {
      name: "Votar este estilo",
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
