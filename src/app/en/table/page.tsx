import type { Metadata } from "next";
import StandingsView from "@/components/pages/StandingsView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "LaLiga table",
  description:
    "The current LaLiga table and where Real Betis are in it: points, matches played and full statistics.",
  alternates: alternatesFor("standings", "en"),
};

// Render at request time. Static prerender would call football-data.org during
// `next build`, which fails when the workflow lacks the API key — e.g. on
// Dependabot CI runs that don't get repository secrets. The table itself is
// cached for an hour (see cachedStandings.ts), so rendering per request does
// not mean an upstream call per request.
export const dynamic = "force-dynamic";

export default function StandingsPageEn() {
  return <StandingsView locale="en" />;
}
