import type { Locale } from "@/lib/i18n/locale";

/**
 * The peña's own story, told on /historia. Sources: the peña's blog
 * (beticosenescocia.blogspot.com, linked entry by entry), the invitation to
 * the opening published by manquepierda.com on 1 December 2010, and LaLiga's
 * 2018 interview. Add only what a source or a member can confirm.
 */
export interface Chapter {
  when: Record<Locale, string>;
  title: Record<Locale, string>;
  text: Record<Locale, string>;
  /** Where it is told in full, in Spanish. */
  source?: string;
}

const BLOG = "https://beticosenescocia.blogspot.com";

/** Juan Morata's account of the night the peña was born. */
export const PROPOSAL: {
  source: string;
  lines: Record<Locale, string[]>;
} = {
  source: `${BLOG}/2011/11/y-si-montamos-una-pena-betica.html`,
  lines: {
    es: [
      "Illo Josemari, ¿montamos una peña bética?",
      "Sí, sí, claro, por supuesto.",
      "Pero en serio.",
      "Que sí, ¡que por supuesto!",
    ],
    en: [
      "Josemari, mate, shall we start a Betis supporters club?",
      "Yes, yes, sure, of course.",
      "No, seriously.",
      "I said yes. Of course!",
    ],
  },
};

export const CHAPTERS: Chapter[] = [
  {
    when: { es: "Noviembre de 2009", en: "November 2009" },
    title: {
      es: "Dos camisetas bajo la lluvia",
      en: "Two shirts in the rain",
    },
    text: {
      es: "Un partido entre desconocidos en los Meadows, un domingo de lluvia. Juan Morata y José María Conde llegan los dos con la camiseta del Betis y acaban hablando en un pub.",
      en: "Strangers playing football on the Meadows on a rainy Sunday. Juan Morata and José María Conde both turn up in a Betis shirt, and end up talking in a pub.",
    },
  },
  {
    when: { es: "Abril de 2010", en: "April 2010" },
    title: { es: "La pregunta", en: "The question" },
    text: {
      es: "Muchas pintas después, apoyados en la barra del Cuckoo's Nest, Juan lo suelta. Luego vinieron el consulado, el papeleo, un poquito de jamón y muchas risas.",
      en: "Many pints later, leaning on the bar of the Cuckoo's Nest, Juan says it out loud. Then came the consulate, the paperwork, a little ham and a lot of laughs.",
    },
    source: PROPOSAL.source,
  },
  {
    when: { es: "4 de diciembre de 2010", en: "4 December 2010" },
    title: { es: "Se inaugura la peña", en: "The club opens" },
    text: {
      es: "Noche de nieve en el Cuckoo's Nest, en Home Street, con champán y la canción de Silvio al Betis. De ella sale nuestro nombre: «No busques más que no hay». Es la primera peña bética del Reino Unido.",
      en: "A snowy night at the Cuckoo's Nest on Home Street, with champagne and Silvio's song to Betis. The line under our name comes from it, and means “look no further, there is nothing else”. It is the first Betis supporters club in the UK.",
    },
    source: `${BLOG}/2011/12/estos-dias-se-cumple-un-ano-de-la.html`,
  },
  {
    when: { es: "Esa misma noche", en: "That same night" },
    title: { es: "Leon, de las Shetland", en: "Leon, from Shetland" },
    text: {
      es: "Entre los invitados, un escocés que no habla ni una palabra de español. Vio un Betis-Valladolid en el Villamarín, en Segunda, y salió bético. Con el Betis ya en Primera, se hizo habitual del Cuckoo's Nest.",
      en: "Among the guests is a Scotsman who does not speak a word of Spanish. He had watched Betis play Valladolid at the Villamarín, in the second division, and left a Betis fan. Once Betis were promoted, he became a regular at the Cuckoo's Nest.",
    },
    source: `${BLOG}/2012/01/leon-un-betico-de-las-remotas-islas.html`,
  },
  {
    when: { es: "Abril de 2012", en: "April 2012" },
    title: {
      es: "En el palco del Villamarín",
      en: "In the directors' box",
    },
    text: {
      es: "Parte de la directiva de la peña ve ganar al Betis contra Osasuna desde el palco, con Rafael Gordillo. José María acaba dando una rueda de prensa improvisada.",
      en: "Some of the club's committee watch Betis beat Osasuna from the directors' box at the Villamarín, with Rafael Gordillo. José María ends up giving an impromptu press conference.",
    },
    source: `${BLOG}/2012/04/la-pena-betica-de-escocia-preside-el.html`,
  },
  {
    when: { es: "Abril de 2013", en: "April 2013" },
    title: {
      es: "Dos escoceses en el derbi",
      en: "Two Scots at the derby",
    },
    text: {
      es: "Craig y David, de Erasmus en Granada, se plantan en el Villamarín para el derbi del 3-3 y lo cuentan en el blog de la peña.",
      en: "Craig and David, on Erasmus in Granada, make it to the Villamarín for the 3-3 derby and write about it on the club's blog.",
    },
    source: `${BLOG}/2013/06/dos-escoceses-en-el-derby-del-3-3.html`,
  },
  {
    when: { es: "2015", en: "2015" },
    title: { es: "El Polwarth Tavern", en: "The Polwarth Tavern" },
    text: {
      es: "Encontramos nuestra casa. Desde entonces vemos aquí los partidos, los de Liga y los de Copa.",
      en: "We find our home. Since then we have watched the matches here, league and cup.",
    },
  },
  {
    when: { es: "2018", en: "2018" },
    title: { es: "Nos llama LaLiga", en: "LaLiga gets in touch" },
    text: {
      es: "LaLiga nos entrevista y nos llama el bastión del Betis en Escocia. Cuando preguntan cuántos somos, decimos la verdad: en un buen día, quince; en otros, dos o tres.",
      en: "LaLiga interviews us and calls us the Betis stronghold in Scotland. When they ask how many we are, we tell the truth: fifteen on a good day, two or three on others.",
    },
    source:
      "https://www.laliga.com/noticias/conoce-a-la-pena-betica-de-escocia-no-busques-mas-que-no-hay",
  },
];
