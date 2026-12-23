export {
  HISTORY,
  JOIN_STEPS,
  ORIGIN_STORY,
  PUB,
  SOCIALS,
} from "@/lib/constants/pena";

/**
 * Content for the full-page style previews at /votacion/estilos/<id>.
 * Fixtures and standings are invented examples (the previews say so on
 * screen); the peña facts are the real ones in src/lib/constants/pena.ts.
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

/** The four sections every redesign keeps, whatever the style. */
export const SIMPLE_NAV = ["Partidos", "Clasificación", "La Peña", "Historia"];

export const WHATSAPP_SHARE = `https://wa.me/?text=${encodeURIComponent(
  `${SAMPLE_NEXT_MATCH.home} – ${SAMPLE_NEXT_MATCH.away}, ${SAMPLE_NEXT_MATCH.dayLong} a las ${SAMPLE_NEXT_MATCH.time} en el Polwarth Tavern. ¿Te vienes?`,
)}`;
