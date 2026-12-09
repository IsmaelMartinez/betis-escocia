import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import SiteChrome from "@/components/layout/SiteChrome";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

describe("SiteChrome", () => {
  it.each(["/", "/partidos", "/votacionx", null])(
    "shows the header on %s",
    (path) => {
      vi.mocked(usePathname).mockReturnValue(path as string);
      render(<SiteChrome>cabecera</SiteChrome>);
      expect(screen.getByText("cabecera")).toBeInTheDocument();
    },
  );

  it.each(["/votacion", "/votacion/estilos/limpio"])(
    "hides it on %s, which draws its own",
    (path) => {
      vi.mocked(usePathname).mockReturnValue(path);
      const { container } = render(<SiteChrome>cabecera</SiteChrome>);
      expect(container).toBeEmptyDOMElement();
    },
  );
});
