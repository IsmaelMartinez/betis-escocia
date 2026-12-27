import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  alternates: alternatesFor("home", "es"),
};

export default function HomePage() {
  return <HomeView locale="es" />;
}
