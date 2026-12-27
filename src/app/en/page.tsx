import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Real Betis supporters club in Edinburgh",
  description:
    "Peña Bética Escocesa: the Real Betis supporters club in Edinburgh. We watch every Betis match at the Polwarth Tavern. Everyone is welcome.",
  alternates: alternatesFor("home", "en"),
};

export default function HomePageEn() {
  return <HomeView locale="en" />;
}
