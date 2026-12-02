import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import SiteChrome from "@/components/layout/SiteChrome";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

describe("SiteChrome", () => {
  it.each(["/", "/partidos", "/votacion", null])(
    "shows the header on %s",
    (path) => {
      vi.mocked(usePathname).mockReturnValue(path as string);
      render(<SiteChrome>cabecera</SiteChrome>);
      expect(screen.getByText("cabecera")).toBeInTheDocument();
    },
  );

  it("hides it on the full-page style previews", () => {
    vi.mocked(usePathname).mockReturnValue("/votacion/estilos/limpio");
    const { container } = render(<SiteChrome>cabecera</SiteChrome>);
    expect(container).toBeEmptyDOMElement();
  });
});
