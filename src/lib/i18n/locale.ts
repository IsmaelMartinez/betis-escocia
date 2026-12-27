/**
 * The site is in Spanish (no prefix) and English (under /en). Every page
 * exists in both, so the language switch keeps people on the same page.
 */

export type Locale = "es" | "en";

export const ROUTES = {
  home: { es: "/", en: "/en" },
  matches: { es: "/partidos", en: "/en/matches" },
  standings: { es: "/clasificacion", en: "/en/table" },
  club: { es: "/la-pena", en: "/en/club" },
  history: { es: "/historia", en: "/en/history" },
  visit: { es: "/visita", en: "/en/visit" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;

export function localeFromPath(pathname: string | null | undefined): Locale {
  return pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "es";
}

/** The same page in the other language, e.g. /partidos/12 → /en/matches/12. */
export function translatePath(pathname: string, to: Locale): string {
  const from = localeFromPath(pathname);
  for (const [key, paths] of Object.entries(ROUTES)) {
    if (pathname === paths[from]) return paths[to];
    if (key !== "home" && pathname.startsWith(`${paths[from]}/`)) {
      return paths[to] + pathname.slice(paths[from].length);
    }
  }
  return ROUTES.home[to];
}

/** Canonical address and hreflang links for a page's metadata. */
export function alternatesFor(key: RouteKey, locale: Locale, suffix = "") {
  return {
    canonical: ROUTES[key][locale] + suffix,
    languages: { es: ROUTES[key].es + suffix, en: ROUTES[key].en + suffix },
  };
}

/** League position: "5º" in Spanish, "5th" in English. */
export function ordinal(n: number, locale: Locale): string {
  if (locale === "es") return `${n}º`;
  const teen = n % 100 >= 11 && n % 100 <= 13;
  const suffix = teen ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${suffix}`;
}
