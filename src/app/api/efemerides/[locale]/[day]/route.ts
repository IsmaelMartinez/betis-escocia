import { EFEMERIDES, getEfemerides } from "@/data/efemerides";
import type { Locale } from "@/lib/i18n/locale";

// One JSON file per day and language, written at build time. Anything else
// is a 404 and is never rendered on demand.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ["es", "en"].flatMap((locale) =>
    Object.keys(EFEMERIDES).map((day) => ({ locale, day })),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; day: string }> },
) {
  const { locale, day } = await params;
  return Response.json(getEfemerides(day, locale as Locale));
}
