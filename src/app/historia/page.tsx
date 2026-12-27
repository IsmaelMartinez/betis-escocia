import type { Metadata } from "next";
import HistoryView from "@/components/pages/HistoryView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Historia",
  description:
    "La historia de la Peña Bética Escocesa desde 2010, las leyendas del Real Betis y los mejores momentos de Joaquín.",
  alternates: alternatesFor("history", "es"),
};

export default function HistoryPage() {
  return <HistoryView locale="es" />;
}
