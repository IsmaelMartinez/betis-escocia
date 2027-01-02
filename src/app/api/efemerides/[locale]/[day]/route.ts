import { EFEMERIDES, getEfemeridesForDate } from "@/data/efemerides";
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
  // Noon in 2024, a leap year, so that 29 February exists
  const date = new Date(`2024-${day}T12:00:00`);
  return Response.json(getEfemeridesForDate(date, locale as Locale));
}
