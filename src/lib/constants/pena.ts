/**
 * The peña's real details, shared by the site's pages, header and footer
 * and by the redesign previews in /votacion.
 */

export const PUB = {
  name: "Polwarth Tavern",
  street: "35 Polwarth Crescent",
  city: "Edinburgh EH11 1HR",
  maps: "https://maps.google.com/maps?q=Polwarth+Tavern+Edinburgh",
};

/** The four sections the peña voted for (December 2026). */
export const NAV_ITEMS = [
  { name: "Partidos", href: "/partidos" },
  { name: "Clasificación", href: "/clasificacion" },
  { name: "La Peña", href: "/la-pena" },
  { name: "Historia", href: "/historia" },
] as const;

export const JOIN_STEPS = [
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
];

export const HISTORY = [
  { year: "2010", text: "Primera peña oficial del Betis en Reino Unido" },
  { year: "2015", text: "Nuevo hogar en el Polwarth Tavern" },
  {
    year: "Hoy",
    text: "Reconocidos por LaLiga como bastión del betismo en Escocia",
  },
];

export const ORIGIN_STORY =
  "El 4 de diciembre de 2010, Juan Morata y José María Conde coincidieron jugando al fútbol en Edimburgo. Los dos llevaban la camiseta del Betis. La idea de la peña vino tomando algo en un pub.";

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

export const PRESS_LINKS = [
  {
    href: "https://www.laliga.com/noticias/conoce-a-la-pena-betica-de-escocia-no-busques-mas-que-no-hay",
    label: "LaLiga: conoce a la peña",
  },
  {
    href: "https://beticosenescocia.blogspot.com/",
    label: "Blog Béticos en Escocia",
  },
  {
    href: "https://www.betisweb.com/foro/principal/betis-fan-s-of-the-universe/6621126-pena-betica-escocesa-no-busques-mas-que-no-hay",
    label: "Foro BetisWeb",
  },
];
