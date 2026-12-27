import type { Metadata } from "next";
import HistoryView from "@/components/pages/HistoryView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "History",
  description:
    "The story of the Real Betis supporters club in Scotland since 2010, the club's legends and Joaquín's best moments.",
  alternates: alternatesFor("history", "en"),
};

export default function HistoryPageEn() {
  return <HistoryView locale="en" />;
}
