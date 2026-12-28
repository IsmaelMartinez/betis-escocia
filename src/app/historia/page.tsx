import type { Metadata } from "next";
import HistoryView from "@/components/pages/HistoryView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Historia",
  description:
    "Cómo nació la Peña Bética Escocesa en un pub de Edimburgo, y lo que ha pasado desde que abrió en 2010.",
  alternates: alternatesFor("history", "es"),
};

export default function HistoryPage() {
  return <HistoryView locale="es" />;
}
