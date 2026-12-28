import type { Metadata } from "next";
import HistoryView from "@/components/pages/HistoryView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "History",
  description:
    "How the Real Betis supporters club in Scotland began in an Edinburgh pub, and what has happened since it opened in 2010.",
  alternates: alternatesFor("history", "en"),
};

export default function HistoryPageEn() {
  return <HistoryView locale="en" />;
}
