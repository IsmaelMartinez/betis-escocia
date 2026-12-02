import type { Metadata } from "next";
import VotacionClient from "@/components/votacion/VotacionClient";

// Shared by link with the peña; kept out of search engines and the menu.
export const metadata: Metadata = {
  title: "Votación: nueva web",
  description:
    "Vota el estilo de la nueva web de la Peña Bética Escocesa, las ideas para simplificarla y el dominio.",
  robots: { index: false, follow: false },
};

export default function VotacionPage() {
  return <VotacionClient />;
}
