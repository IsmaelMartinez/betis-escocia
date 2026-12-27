import type { Metadata } from "next";
import MatchesView from "@/components/pages/MatchesView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Matches",
  description:
    "Upcoming Real Betis matches and results. We watch them all at the Polwarth Tavern in Edinburgh.",
  alternates: alternatesFor("matches", "en"),
};

export default function MatchesPageEn() {
  return <MatchesView locale="en" />;
}
