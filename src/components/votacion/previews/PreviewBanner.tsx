import Link from "next/link";
import { STYLE_OPTIONS } from "@/lib/votacion/options";

/** Thin bar above every style preview: what this is, and where to go next. */
export default function PreviewBanner({ current }: { current: string }) {
  const style = STYLE_OPTIONS.find((o) => o.id === current);
  return (
    <div className="sticky top-0 z-50 bg-black/90 text-white text-xs sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2">
        <span>
          <b>Vista previa:</b> {style?.name} · datos de ejemplo
        </span>
        <nav aria-label="Otros estilos" className="flex flex-wrap gap-x-3">
          {STYLE_OPTIONS.filter((o) => o.id !== current).map((o) => (
            <Link
              key={o.id}
              href={`/votacion/estilos/${o.id}`}
              className="underline decoration-white/40 underline-offset-2 hover:decoration-white"
            >
              {o.name}
            </Link>
          ))}
        </nav>
        <Link
          href="/votacion"
          className="ml-auto rounded bg-white px-2 py-0.5 font-semibold text-black hover:bg-betis-verde-light"
        >
          ← Volver a votar
        </Link>
      </div>
    </div>
  );
}
