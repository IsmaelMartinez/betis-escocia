/**
 * The choices on the /votacion page, where the peña votes on the site
 * redesign and on a domain name. Ids are stored in ballots, so never rename
 * one once voting has started; add new entries instead.
 */

export type StyleOption = {
  id: string;
  name: string;
  /** One line for the compact voting card. */
  short: string;
  pitch: string;
  changes: string[];
  ideal: string;
};

export type DomainOption = {
  id: string;
  why: string;
  price: string;
};

export type ItemOption = {
  id: string;
  title: string;
  text: string;
};

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: "partido",
    name: "Día de partido",
    short: "Lo primero: cuándo y dónde es el próximo partido.",
    pitch:
      "La web como la pizarra del pub: lo primero que ves es cuándo y dónde es el próximo partido.",
    changes: [
      "Portada = próximo partido, con la hora de Escocia y botón para compartir por WhatsApp",
      "Solo tres secciones, en una barra abajo como en una app",
      "Fondo azul marino con acentos oro",
    ],
    ideal: "la mayoría entra para saber a qué hora quedamos.",
  },
  {
    id: "limpio",
    name: "Verdiblanco limpio",
    short: "Blanco, verde y sin adornos. Sobria y clara.",
    pitch:
      "Blanco, verde y mucho aire. El mismo contenido de hoy, sin texturas ni adornos.",
    changes: [
      "Fondo blanco; las franjas verdiblancas solo como firma arriba",
      "Una tipografía para titulares y otra para texto",
      "Tarjetas sencillas que se leen bien en el móvil y al sol",
    ],
    ideal: "queremos algo sobrio que envejezca bien.",
  },
  {
    id: "album",
    name: "Álbum de la peña",
    short: "Fotos e historias de la gente por delante.",
    pitch:
      "La gente por delante del club: fotos de los partidos en el Polwarth e historias de béticos en Escocia.",
    changes: [
      "Galería de fotos en la portada",
      "Historias cortas de socios: cómo llegaron, su partido favorito",
      "Partidos y clasificación pasan a segundo plano",
    ],
    ideal: "queremos transmitir ambiente y atraer a gente nueva.",
  },
  {
    id: "renovada",
    name: "La de siempre, renovada",
    short: "La web de ahora, más ligera y ordenada.",
    pitch:
      "La web que ya conocemos, más ligera: mismo estilo y colores, pero con menos capas, menos secciones y el partido más a mano.",
    changes: [
      "Se queda la cabecera azul y verde, el oro y las letras de ahora",
      "Fuera los fondos repetidos: una sola textura, solo en la cabecera",
      "Menú más corto y el próximo partido justo debajo de la cabecera",
    ],
    ideal: "nos gusta lo que hay y solo queremos ordenarlo.",
  },
  {
    id: "tartan",
    name: "Tartán bético",
    short: "Betis y Escocia a todo color: verde, azul y cardo.",
    pitch:
      "La más escocesa y la más viva: un tartán propio en verde Betis, azul de la bandera escocesa y morado del cardo.",
    changes: [
      "Tartán verdiblanco-escocés como seña de identidad",
      "Colores vivos: verde Betis, azul saltire y morado cardo",
      "Secciones con un color cada una, fáciles de encontrar",
    ],
    ideal: "queremos que se note a la primera que somos béticos de Escocia.",
  },
];

export const ITEM_OPTIONS: ItemOption[] = [
  {
    id: "menu4",
    title: "Menú de 7 a 4 secciones",
    text: "Partidos, Clasificación, La Peña (Nosotros y Únete juntos) e Historia (Leyendas y Joaquín juntos).",
  },
  {
    id: "portada",
    title: "La portada empieza por el próximo partido",
    text: "Hora en Escocia, sitio y un botón para compartirlo por WhatsApp, antes que cualquier otra cosa.",
  },
  {
    id: "calma",
    title: "Quitar efectos decorativos",
    text: "Fuera texturas de tartán, brillos dorados y una de las tres tipografías. La web carga antes en el móvil.",
  },
  {
    id: "calendario",
    title: "Calendario de partidos para el móvil",
    text: "Suscribirse en Google o Apple Calendar a los partidos del Betis con la hora de Edimburgo.",
  },
  {
    id: "visita",
    title: "Guía para béticos de visita",
    text: "Una página corta: cómo llegar al Polwarth, qué esperar, sin reservas, niños bienvenidos.",
  },
  {
    id: "ingles",
    title: "Versión en inglés",
    text: "Para parejas, amigos escoceses y visitantes que no hablan español.",
  },
  {
    id: "fotos",
    title: "Fotos de los partidos en el Polwarth",
    text: "Una galería con las fotos que ya subimos a Instagram.",
  },
  {
    id: "efemerides",
    title: "Mantener «Tal día como hoy»",
    text: "La efeméride bética diaria que sale hoy en la portada.",
  },
  {
    id: "joaquin",
    title: "Mantener la página de Joaquín",
    text: "Sus mejores momentos, dentro de la sección Historia.",
  },
];

export const DOMAIN_OPTIONS: DomainOption[] = [
  {
    id: "beticosenescocia.com",
    why: "El mismo nombre que el grupo de Facebook, el blog y el canal de YouTube.",
    price: "≈ £10 al año",
  },
  {
    id: "rbetisescocia.com",
    why: "Igual que nuestro Instagram y X (@rbetisescocia). Corto y fácil de escribir.",
    price: "≈ £10 al año",
  },
  {
    id: "penabeticaescocesa.com",
    why: "El nombre oficial de la peña, sin la ñ porque da problemas en las direcciones web.",
    price: "≈ £10 al año",
  },
  {
    id: "nobusquesmasquenohay.com",
    why: "Nuestro lema. Muy nuestro, pero largo y difícil de deletrear para quien no habla español.",
    price: "≈ £10 al año",
  },
  {
    id: "betisescocia.scot",
    why: "Dominio escocés: deja claro dónde estamos y es corto. Más caro que un .com.",
    price: "≈ £20–35 al año",
  },
  {
    id: "beticosenescocia.scot",
    why: "El nombre de siempre (Facebook, blog, YouTube) con dominio escocés. Más caro que un .com.",
    price: "≈ £20–35 al año",
  },
  {
    id: "betisedinburgh.com",
    why: "En inglés: fácil para amigos escoceses, parejas y visitantes.",
    price: "≈ £10 al año",
  },
];

export const STYLE_IDS = STYLE_OPTIONS.map((o) => o.id) as [
  string,
  ...string[],
];
export const DOMAIN_IDS = DOMAIN_OPTIONS.map((o) => o.id) as [
  string,
  ...string[],
];
export const ITEM_IDS = ITEM_OPTIONS.map((o) => o.id) as [string, ...string[]];

/** Comment targets: the whole page, or one style or domain option. */
export const COMMENT_TARGETS: { id: string; label: string }[] = [
  { id: "general", label: "La web en general" },
  ...STYLE_OPTIONS.map((o) => ({
    id: `estilo:${o.id}`,
    label: `Estilo: ${o.name}`,
  })),
  ...ITEM_OPTIONS.map((o) => ({
    id: `idea:${o.id}`,
    label: `Idea: ${o.title}`,
  })),
  ...DOMAIN_OPTIONS.map((o) => ({
    id: `dominio:${o.id}`,
    label: `Dominio: ${o.id}`,
  })),
];
