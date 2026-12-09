import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  usePathname: vi.fn(),
}));

import StylePreviewPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/votacion/estilos/[estilo]/page";
import { STYLE_OPTIONS } from "@/lib/votacion/options";

const params = (estilo: string) => ({ params: Promise.resolve({ estilo }) });

describe("/votacion/estilos/[estilo]", () => {
  it("prerenders one page per style option", () => {
    expect(generateStaticParams()).toEqual(
      STYLE_OPTIONS.map((o) => ({ estilo: o.id })),
    );
  });

  it.each([
    ["partido", "Compartir por WhatsApp"],
    ["limpio", "Cómo unirte"],
    ["album", "Historias de la peña"],
    ["renovada", "Únete en tres pasos"],
    ["tartan", "Béticos en Escocia"],
  ])("renders the %s preview with its banner", async (id, marker) => {
    render(await StylePreviewPage(params(id)));
    const style = STYLE_OPTIONS.find((o) => o.id === id)!;
    expect(screen.getByText(/datos de ejemplo/)).toHaveTextContent(style.name);
    expect(screen.getByText(marker)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "← Volver a votar" }),
    ).toHaveAttribute("href", "/votacion");
    // Links to the other styles, not to itself.
    const others = screen.getByRole("navigation", { name: "Otros estilos" });
    expect(others.querySelectorAll("a")).toHaveLength(STYLE_OPTIONS.length - 1);
    expect(
      others.querySelector(`a[href="/votacion/estilos/${id}"]`),
    ).toBeNull();
  });

  it("404s an unknown style", async () => {
    await expect(StylePreviewPage(params("bufanda"))).rejects.toThrow(
      "NEXT_NOT_FOUND",
    );
  });

  it("is kept out of search engines", async () => {
    const meta = await generateMetadata(params("limpio"));
    expect(meta.title).toBe("Vista previa: Verdiblanco limpio");
    expect(meta.robots).toEqual({ index: false, follow: false });
    expect((await generateMetadata(params("x"))).title).toBe("Vista previa");
  });
});
