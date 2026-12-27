import type { Metadata } from "next";
import StandingsView from "@/components/pages/StandingsView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Clasificación de La Liga",
  description:
    "Clasificación actual de La Liga Santander con la posición del Real Betis. Puntos, partidos jugados y estadísticas completas.",
  alternates: alternatesFor("standings", "es"),
};

// Render at request time. Static prerender would call football-data.org during
// `next build`, which fails when the workflow lacks the API key — e.g. on
// Dependabot CI runs that don't get repository secrets. The table itself is
// cached for an hour (see cachedStandings.ts), so rendering per request does
// not mean an upstream call per request.
export const dynamic = "force-dynamic";

export default function StandingsPage() {
  return <StandingsView locale="es" />;
}
