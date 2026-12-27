import type { Metadata } from "next";
import ClubView from "@/components/pages/ClubView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "La Peña",
  description:
    "Quiénes somos y cómo unirte a la Peña Bética Escocesa: vemos todos los partidos del Betis en el Polwarth Tavern de Edimburgo.",
  alternates: alternatesFor("club", "es"),
};

export default function ClubPage() {
  return <ClubView locale="es" />;
}
