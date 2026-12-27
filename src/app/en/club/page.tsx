import type { Metadata } from "next";
import ClubView from "@/components/pages/ClubView";
import { alternatesFor } from "@/lib/i18n/locale";

export const metadata: Metadata = {
  title: "The Club",
  description:
    "Who we are and how to join the Real Betis supporters club in Scotland: we watch every Betis match at the Polwarth Tavern in Edinburgh.",
  alternates: alternatesFor("club", "en"),
};

export default function ClubPageEn() {
  return <ClubView locale="en" />;
}
