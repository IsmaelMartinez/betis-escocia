/**
 * Content for the full-page style previews at /votacion/estilos/<id>.
 * Fixtures and standings are invented examples (the previews say so on
 * screen); the peña facts are the real ones from /nosotros and /unete.
 */

export const SAMPLE_NEXT_MATCH = {
  home: "Real Betis",
  away: "Sevilla FC",
  competition: "LaLiga",
  dayShort: "SÁB",
  dayLong: "Sábado 12 de diciembre",
  time: "20:00",
};

export const SAMPLE_UPCOMING = [
  {
    when: "Jue 17 dic · 21:00",
    match: "Real Betis – Lazio",
    competition: "Europa League",
  },
  {
    when: "Dom 20 dic · 15:15",
    match: "Getafe – Real Betis",
    competition: "LaLiga",
  },
  {
    when: "Sáb 3 ene · 17:30",
    match: "Real Betis – Girona",
    competition: "LaLiga",
  },
];

export const SAMPLE_STANDINGS = [
  { pos: 3, team: "Atlético de Madrid", played: 15, pts: 33 },
  { pos: 4, team: "Villarreal", played: 15, pts: 31 },
  { pos: 5, team: "Real Betis", played: 15, pts: 29, betis: true },
  { pos: 6, team: "Athletic Club", played: 15, pts: 27 },
  { pos: 7, team: "Real Sociedad", played: 15, pts: 25 },
];

export const PUB = {
  name: "Polwarth Tavern",
  street: "35 Polwarth Crescent",
  city: "Edinburgh EH11 1HR",
  maps: "https://maps.google.com/maps?q=Polwarth+Tavern+Edinburgh",
};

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

/** The four sections every redesign keeps, whatever the style. */
export const SIMPLE_NAV = ["Partidos", "Clasificación", "La Peña", "Historia"];

export const WHATSAPP_SHARE = `https://wa.me/?text=${encodeURIComponent(
  `${SAMPLE_NEXT_MATCH.home} – ${SAMPLE_NEXT_MATCH.away}, ${SAMPLE_NEXT_MATCH.dayLong} a las ${SAMPLE_NEXT_MATCH.time} en el Polwarth Tavern. ¿Te vienes?`,
)}`;
