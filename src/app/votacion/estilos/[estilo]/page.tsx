import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PreviewBanner from "@/components/votacion/previews/PreviewBanner";
import PartidoPreview from "@/components/votacion/previews/PartidoPreview";
import LimpioPreview from "@/components/votacion/previews/LimpioPreview";
import AlbumPreview from "@/components/votacion/previews/AlbumPreview";
import RenovadaPreview from "@/components/votacion/previews/RenovadaPreview";
import TartanPreview from "@/components/votacion/previews/TartanPreview";
import { STYLE_OPTIONS } from "@/lib/votacion/options";

/**
 * Full-page previews of each proposed style, linked from /votacion. They
 * render without the current site header and footer (see SiteChrome) so
 * each one shows the whole page as it would look.
 */

const PREVIEWS: Record<string, () => React.ReactElement> = {
  partido: PartidoPreview,
  limpio: LimpioPreview,
  album: AlbumPreview,
  renovada: RenovadaPreview,
  tartan: TartanPreview,
};

type Params = { params: Promise<{ estilo: string }> };

export function generateStaticParams() {
  return STYLE_OPTIONS.map((o) => ({ estilo: o.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { estilo } = await params;
  const style = STYLE_OPTIONS.find((o) => o.id === estilo);
  return {
    title: style ? `Vista previa: ${style.name}` : "Vista previa",
    robots: { index: false, follow: false },
  };
}

export default async function StylePreviewPage({ params }: Params) {
  const { estilo } = await params;
  const Preview = PREVIEWS[estilo];
  if (!Preview) notFound();
  return (
    <>
      <PreviewBanner current={estilo} />
      <Preview />
    </>
  );
}
