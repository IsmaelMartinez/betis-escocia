import type { Locale } from "@/lib/i18n/locale";

/**
 * football-data.org marks a fixture whose kick-off time LaLiga has not set
 * yet as SCHEDULED and stores it at 00:00 UTC; once the time is announced
 * the status becomes TIMED. We show "hora por confirmar" instead of a
 * misleading midnight (01:00 in British summer time).
 */
export const KICKOFF_TBC: Record<Locale, string> = {
  es: "Hora por confirmar",
  en: "Kick-off time to be confirmed",
};

export function isKickoffConfirmed(status: string | undefined): boolean {
  return status !== "SCHEDULED";
}
