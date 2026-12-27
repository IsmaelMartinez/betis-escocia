import type { Metadata } from "next";
import VisitView from "@/components/pages/VisitView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Guía para béticos de visita",
  description:
    "¿Estás de visita en Edimburgo? Dónde y cuándo vemos los partidos del Betis, qué esperar y cómo encontrarnos.",
  alternates: alternatesFor("visit", "es"),
};

export default function VisitPage() {
  return <VisitView locale="es" />;
}
