import type { Metadata } from "next";
import MatchesView from "@/components/pages/MatchesView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Partidos",
  description:
    "Próximos partidos y resultados del Real Betis. Los vemos todos en el Polwarth Tavern de Edimburgo.",
  alternates: alternatesFor("matches", "es"),
};

export default function MatchesPage() {
  return <MatchesView locale="es" />;
}
