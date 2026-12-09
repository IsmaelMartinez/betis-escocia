import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";

const store = vi.hoisted(() => ({ getResults: vi.fn() }));
vi.mock("@/lib/votacion/store", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/votacion/store")>();
  return { ...actual, ...store };
});

import ResultadosPage, {
  dynamic,
  metadata,
} from "@/app/votacion/resultados/page";
import { emptyResults } from "@/lib/votacion/store";

describe("/votacion/resultados", () => {
  beforeEach(() => {
    vi.stubEnv("KV_REST_API_URL", "https://kv.example");
    vi.stubEnv("KV_REST_API_TOKEN", "secret");
    vi.stubEnv("VOTACION_RONDA", "2");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("is rendered fresh on every visit and kept out of search engines", () => {
    expect(dynamic).toBe("force-dynamic");
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it("shows the current round's results", async () => {
    const r = emptyResults();
    r.voters = 2;
    r.styles.limpio = 2;
    store.getResults.mockResolvedValueOnce({ results: r, mine: null });
    render(await ResultadosPage());
    expect(screen.getByText(/Ronda 2/)).toBeInTheDocument();
    expect(screen.getByText(/2 personas han votado/)).toBeInTheDocument();
    expect(screen.getAllByText("Verdiblanco limpio").length).toBeGreaterThan(0);
  });

  it("says so when voting is not set up", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    render(await ResultadosPage());
    expect(store.getResults).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("no está activa");
  });

  it("says so when the store fails", async () => {
    store.getResults.mockRejectedValueOnce(new Error("down"));
    render(await ResultadosPage());
    expect(screen.getByRole("status")).toHaveTextContent(
      "No se pueden cargar los resultados",
    );
  });
});
