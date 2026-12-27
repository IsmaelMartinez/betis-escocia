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

/**
 * Match dates and times are always Scottish time: that is when we meet at
 * the pub. Naming the zone matters, as the server runs in UTC and visitors
 * may be reading from Spain.
 */
const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Europe/London",
});
const timeFmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Europe/London",
});

export const SCOTTISH_TIME: Record<Locale, string> = {
  es: "hora de Escocia",
  en: "Scottish time",
};

/** "17/01/2027", the same in both languages. */
export function matchDate(utcDate: string): string {
  return dateFmt.format(new Date(utcDate));
}

/** "20:00", the same in both languages. */
export function matchTime(utcDate: string): string {
  return timeFmt.format(new Date(utcDate));
}
