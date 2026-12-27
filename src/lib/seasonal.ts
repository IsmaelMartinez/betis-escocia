/**
 * Seasonal greetings for the strip under the header. Dates are read in
 * Scottish time, and the strip switches itself on and off, so nobody has to
 * remember to take it down:
 *
 * - 1–30 December: Christmas
 * - 31 December and 1 January: Hogmanay
 * - 2–6 January: Reyes (Epiphany, the end of the Spanish Christmas)
 */
export type Season = "navidad" | "hogmanay" | "reyes";

export interface SeasonalGreeting {
  season: Season;
  icon: string;
  text: string;
}

function scottishDate(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

export function getSeason(now: Date): Season | null {
  const { month, day } = scottishDate(now);
  if (month === 12 && day <= 30) return "navidad";
  if ((month === 12 && day === 31) || (month === 1 && day === 1))
    return "hogmanay";
  if (month === 1 && day <= 6) return "reyes";
  return null;
}

export function getSeasonalGreeting(
  now: Date,
  lang: "es" | "en" = "es",
): SeasonalGreeting | null {
  const season = getSeason(now);
  if (!season) return null;
  const { year, month } = scottishDate(now);
  // On 31 December we wish a happy *next* year.
  const newYear = month === 12 ? year + 1 : year;

  const text = {
    es: {
      navidad:
        "¡Feliz Navidad, béticos! La Peña Bética Escocesa os desea unas fiestas en verdiblanco.",
      hogmanay: `¡Feliz Hogmanay y próspero ${newYear}! Que el año nuevo venga verdiblanco.`,
      reyes: "¡Felices Reyes, béticos! Que los Magos nos traigan tres puntos.",
    },
    en: {
      navidad: "Merry Christmas from the Peña Bética Escocesa!",
      hogmanay: `Happy Hogmanay and a green-and-white ${newYear}!`,
      reyes: "Happy Three Kings' Day from the peña!",
    },
  }[lang][season];

  const icon = { navidad: "🎄", hogmanay: "🎆", reyes: "👑" }[season];
  return { season, icon, text };
}
