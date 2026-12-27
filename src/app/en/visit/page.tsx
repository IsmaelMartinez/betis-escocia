import type { Metadata } from "next";
import VisitView from "@/components/pages/VisitView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "Visitors' guide",
  description:
    "Visiting Edinburgh? Where and when we watch Real Betis matches, what to expect and how to find us.",
  alternates: alternatesFor("visit", "en"),
};

export default function VisitPageEn() {
  return <VisitView locale="en" />;
}
