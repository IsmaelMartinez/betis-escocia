/**
 * The peña's real details, shared by the site's pages, header and footer.
 * Anything people read is keyed by language.
 */
import { ROUTES, type Locale, type RouteKey } from "@/lib/i18n/locale";

export const PUB = {
  name: "Polwarth Tavern",
  street: "35 Polwarth Crescent",
  city: "Edinburgh EH11 1HR",
  maps: "https://maps.google.com/maps?q=Polwarth+Tavern+Edinburgh",
};

/** The four sections the peña voted for (December 2026). */
const NAV_LABELS: [RouteKey, Record<Locale, string>][] = [
  ["matches", { es: "Partidos", en: "Matches" }],
  ["standings", { es: "Clasificación", en: "Table" }],
  ["club", { es: "La Peña", en: "The Club" }],
  ["history", { es: "Historia", en: "History" }],
];

export function navItems(locale: Locale) {
  return NAV_LABELS.map(([key, name]) => ({
    name: name[locale],
    href: ROUTES[key][locale],
  }));
}

export const JOIN_STEPS: Record<Locale, { title: string; text: string }[]> = {
  es: [
    {
      title: "Aparece",
      text: "Ven al Polwarth Tavern 15 minutos antes del partido. No hace falta reservar.",
    },
    {
      title: "Conéctate",
      text: "Síguenos en Facebook e Instagram para estar al día de partidos, planes y fotos.",
    },
    {
      title: "Disfruta",
      text: "Sin cuotas ni gastos. Ambiente familiar y niños bienvenidos. No hace falta más.",
    },
  ],
  en: [
    {
      title: "Turn up",
      text: "Come to the Polwarth Tavern 15 minutes before kick-off. No booking needed.",
    },
    {
      title: "Stay in touch",
      text: "Follow us on Facebook and Instagram for matches, plans and photos.",
    },
    {
      title: "Enjoy it",
      text: "No fees and nothing to pay. Family-friendly, and children are welcome. That's all there is to it.",
    },
  ],
};

export const HISTORY: Record<Locale, { year: string; text: string }[]> = {
  es: [
    { year: "2010", text: "Primera peña oficial del Betis en Reino Unido" },
    { year: "2015", text: "Nuevo hogar en el Polwarth Tavern" },
    {
      year: "Hoy",
      text: "Reconocidos por LaLiga como bastión del betismo en Escocia",
    },
  ],
  en: [
    { year: "2010", text: "First official Betis supporters club in the UK" },
    { year: "2015", text: "A new home at the Polwarth Tavern" },
    {
      year: "Today",
      text: "Recognised by LaLiga as the stronghold of Betis support in Scotland",
    },
  ],
};

export const ORIGIN_STORY: Record<Locale, string> = {
  es: "El 4 de diciembre de 2010, Juan Morata y José María Conde coincidieron jugando al fútbol en Edimburgo. Los dos llevaban la camiseta del Betis. La idea de la peña vino tomando algo en un pub.",
  en: "On 4 December 2010, Juan Morata and José María Conde met playing football in Edinburgh. Both were wearing a Betis shirt. The idea for the club came over a drink in a pub.",
};

export const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/groups/beticosenescocia/",
  },
  { label: "Instagram", href: "https://www.instagram.com/rbetisescocia/" },
  { label: "X", href: "https://x.com/rbetisescocia" },
  { label: "YouTube", href: "https://www.youtube.com/beticosenescocia" },
];

export const INSTAGRAM = SOCIALS[1].href;

const PRESS: { href: string; label: Record<Locale, string> }[] = [
  {
    href: "https://www.laliga.com/noticias/conoce-a-la-pena-betica-de-escocia-no-busques-mas-que-no-hay",
    label: {
      es: "LaLiga: conoce a la peña",
      en: "LaLiga: meet the club (in Spanish)",
    },
  },
  {
    href: "https://beticosenescocia.blogspot.com/",
    label: {
      es: "Blog Béticos en Escocia",
      en: "Béticos en Escocia blog (in Spanish)",
    },
  },
  {
    href: "https://www.betisweb.com/foro/principal/betis-fan-s-of-the-universe/6621126-pena-betica-escocesa-no-busques-mas-que-no-hay",
    label: { es: "Foro BetisWeb", en: "BetisWeb forum (in Spanish)" },
  },
];

export function pressLinks(locale: Locale) {
  return PRESS.map((l) => ({ href: l.href, label: l.label[locale] }));
}
