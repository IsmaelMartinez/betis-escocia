/**
 * Efemérides del Real Betis Balompié
 *
 * Datos históricos con comentarios estilo La Hora Chanante:
 * dramáticos, absurdos, irreverentes y siempre béticos.
 *
 * Formato: clave "MM-DD" → array de eventos para ese día.
 */

import type { Locale } from "@/lib/i18n/locale";
import { EFEMERIDES_EN, EFEMERIDES_FALLBACKS_EN } from "./efemerides.en";
import { MORE_EFEMERIDES } from "./efemerides.more";

export interface Efemeride {
  /** Año del evento */
  year: number;
  /** Título corto del evento */
  title: string;
  /** Descripción chanante del evento */
  description: string;
  /** Categoría temática */
  category:
    | "titulo"
    | "gol"
    | "fichaje"
    | "fundacion"
    | "anecdota"
    | "europa"
    | "cumple"
    | "escocia"
    | "curiosidad";
}

/**
 * Fallbacks mensuales temáticos sobre Escocia para días sin efemérides registradas.
 * Se elige según el mes (índice 0-11).
 */
export const EFEMERIDES_FALLBACKS: Efemeride[] = [
  {
    year: 0,
    title: "Enero escocés: mes de Hogmanay y whisky caliente",
    description:
      "Enero en Escocia empieza con resaca de Hogmanay y la promesa de días más largos. El bético en Edimburgo sobrevive al frío con recuerdos del Villamarín y la esperanza del mercado de invierno. Si Escocia inventó el whisky para combatir este frío, el bético inventó el 'manque pierda' para combatir todo lo demás.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Febrero en Escocia: frío, poesía y valentía",
    description:
      "Febrero en Edimburgo es oscuro, frío y ventoso. Perfecto para reflexionar sobre la vida, el fútbol y por qué uno eligió ser del Betis. Los escoceses tienen un dicho: 'What's fur ye'll no go by ye' (lo que es para ti no te pasará de largo). Muy bético. Muy sabio.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Marzo escocés: despierta la primavera (más o menos)",
    description:
      "En Escocia, marzo significa que los días se alargan y el viento solo te tira al suelo el 80% de las veces. Los narcisos aparecen en los parques de Edimburgo como señal de esperanza. Como cuando el Betis encadena dos victorias seguidas: inesperado pero bienvenido.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Abril en Escocia: los castillos despiertan",
    description:
      "Abril trae algo parecido al buen tiempo a Escocia. Los turistas empiezan a llegar, los castillos se llenan y Arthur's Seat se llena de valientes. El bético en Edimburgo sale del hibernaje invernal y empieza a planificar dónde ver los partidos de final de temporada.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Mayo escocés: luz eterna y fin de liga",
    description:
      "En mayo, Edimburgo tiene casi 17 horas de luz. El sol no se pone hasta las 21:30. Perfecto para ver los últimos partidos de la temporada con luz natural. Los escoceses salen a pasear como si acabaran de descubrir que existe el sol. Porque básicamente es así.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Junio en Escocia: solsticio y noches blancas",
    description:
      "El solsticio de verano convierte Edimburgo en una ciudad que casi no duerme. Amanece a las 4:30 y oscurece a las 22:00. Los escoceses aprovechan cada rayo de sol como si fuera el último. Porque probablemente lo es hasta septiembre.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Julio escocés: Highland Games y pretemporada",
    description:
      "Julio en Escocia es tiempo de Highland Games, lanzamiento de tronco y gaita a todo volumen. Mientras el Betis hace pretemporada, los escoceses compiten en deportes que requieren llevar falda y lanzar objetos pesados. Cada cultura tiene sus cosas.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Agosto en Edimburgo: la ciudad se transforma",
    description:
      "Agosto es EL mes de Edimburgo. El Festival Fringe llena cada rincón de teatro, comedia y arte callejero. La ciudad triplica su población. Encontrar mesa en un pub es más difícil que encontrar entradas para un Betis-Sevilla. Y eso ya es decir.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Septiembre escocés: otoño y fase de grupos",
    description:
      "Septiembre en Escocia huele a hojas mojadas y empieza la cuenta atrás hacia el invierno. Las Highlands se tiñen de naranja y rojo. El bético en Edimburgo vuelve a la rutina con la liga en marcha y la esperanza intacta. Como cada septiembre desde 1907.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Octubre en Escocia: oscurece pero no nos rendimos",
    description:
      "El cambio de hora golpea fuerte en Escocia. A las 16:30 ya es de noche. Los escoceses no se quejan: encienden la chimenea, sirven un dram de whisky y siguen adelante. El bético en Edimburgo hace lo mismo pero con aceitunas y retransmisiones de LaLiga.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Noviembre escocés: St Andrew's se acerca",
    description:
      "Noviembre en Escocia es frío, húmedo y ventoso. O sea, noviembre normal. Pero se acerca St Andrew's Day y con él la celebración de todo lo escocés. El bético en Edimburgo ya es medio escocés a estas alturas: se queja del tiempo pero no se iría a ningún lado.",
    category: "escocia",
  },
  {
    year: 0,
    title: "Diciembre: Edimburgo se ilumina",
    description:
      "El mercadillo navideño de Edimburgo transforma la ciudad en un cuento de Dickens con luces, noria y el castillo de fondo. Hogmanay se acerca y los escoceses preparan la fiesta más grande del año. El bético brinda con cava... o con Irn-Bru. Aquí ya todo vale.",
    category: "escocia",
  },
];

/** Mapa de efemérides indexado por "MM-DD" */
export const EFEMERIDES: Record<string, Efemeride[]> = {
  // === ENERO ===
  "01-01": [
    {
      year: 2023,
      title: "Año nuevo, vida bética",
      description:
        "Nos comimos las uvas siendo campeones de Copa. Doce campanadas y en cada una un «campeones, campeones». Nadie llegó a la número doce con la boca cerrada. Precioso y pegajoso.",
      category: "titulo",
    },
  ],

  // === FEBRERO ===
  "02-10": [
    {
      year: 2007,
      title: "Betis 3-2 Celta en el Villamarín",
      description:
        "Ganamos 3-2 y rugió el campo entero. Un señor de Nervión llamó para quejarse del ruido. Se le dijo que bajara la tele. Contestó que no era la tele, que éramos nosotros. Pues eso.",
      category: "gol",
    },
  ],

  // === MARZO ===

  // === ABRIL ===
  "04-08": [
    {
      year: 1928,
      title: "Se funda oficialmente la Liga española",
      description:
        "Se decide que habrá una Liga y que jugarán todos contra todos, ida y vuelta. Uno levantó la mano y preguntó: «¿Y los domingos por la tarde qué va a hacer la gente?». Pues esto.",
      category: "fundacion",
    },
  ],
  "04-23": [
    {
      year: 2022,
      title: "BETIS CAMPEÓN DE COPA DEL REY",
      description:
        "Penaltis contra el Valencia. Cada penalti, un infarto. Cada gol, una resurrección. Claudio Bravo para el último y el universo entero se tiñe de verde. 17 AÑOS ESPERANDO. Se acabó. CAMPEONEEEES. Llora, ríe, abraza a un desconocido. Todo vale. TODO.",
      category: "titulo",
    },
  ],

  // === MAYO ===

  // === JUNIO ===

  // === JULIO ===

  // === AGOSTO ===

  // === SEPTIEMBRE ===
  "09-12": [
    {
      year: 1907,
      title: "Se funda el Sevilla Balompié",
      description:
        "Unos estudiantes de Sevilla compran un balón y fundan un club. Fue el último día que alguno de ellos aprobó algo. Gracias, muchachos. Mereció la pena.",
      category: "fundacion",
    },
  ],

  // === OCTUBRE ===
  "10-15": [
    {
      year: 2002,
      title: "Denilson dribla a medio equipo rival",
      description:
        "Denilson empieza a regatear. Se va de cinco. Del quinto se vuelve a ir porque le había gustado. A la salida había uno en el aparcamiento que todavía estaba buscándolo.",
      category: "gol",
    },
  ],

  // === NOVIEMBRE ===

  // === DICIEMBRE ===

  // Extra dates to cover more of the calendar
  "01-28": [
    {
      year: 2017,
      title: "Joaquín cumple 600 partidos oficiales",
      description:
        "Seiscientos partidos. Si los pones seguidos, son treinta y siete días y medio de Joaquín sin parar. Hay quien lo ha propuesto como tratamiento.",
      category: "anecdota",
    },
  ],
  "02-05": [
    {
      year: 2023,
      title: "Betis en Europa desafiando las estadísticas",
      description:
        "Jueves europeo. Medio beticismo pide el día libre «por motivos familiares». El jefe pregunta cuántos primos se nos pueden casar en jueves. Once. Y siete en el banquillo.",
      category: "europa",
    },
  ],
  "03-05": [
    {
      year: 2000,
      title: "Finidi George ilumina el Villamarín",
      description:
        "Finidi se fue de uno, de otro, y luego volvió a por el primero, que le había caído simpático. Al terminar, el lateral le pidió la hora y se la dieron en Nigeria.",
      category: "gol",
    },
  ],
  "04-15": [
    {
      year: 2023,
      title: "Betis celebra el aniversario de la Copa 2022",
      description:
        "Falta una semana para el aniversario de la Copa y ya estamos celebrándolo. ¿Cuándo se para? Se ha consultado con un médico y ha dicho que él también iba.",
      category: "titulo",
    },
  ],
  "08-01": [
    {
      year: 2017,
      title: "Empieza la pretemporada",
      description:
        "Vuelve la pretemporada y con ella la frase: «Este año sí». Se dice en agosto, de pie, con el dedo levantado. En septiembre se repite sentado. En noviembre, mirando al suelo. En agosto otra vez de pie.",
      category: "anecdota",
    },
  ],
  "09-01": [
    {
      year: 2020,
      title: "Cierre de mercado de fichajes",
      description:
        "Último día de mercado. El bético mira el móvil cada cuatro segundos. A las doce menos uno respira: no han vendido a nadie. A las doce y uno cae en que tampoco ha venido nadie.",
      category: "fichaje",
    },
  ],
  "10-28": [
    {
      year: 2011,
      title: "Beñat Etxebarría marca de falta directa",
      description:
        "Beñat pone el balón, da tres pasos atrás y mira la escuadra como quien mira un piso que le gusta. El balón entró a vivir.",
      category: "gol",
    },
  ],

  // =====================
  // === ESCOCIA ===
  // =====================

  // === ENERO (Escocia) ===
  "01-19": [
    {
      year: 1736,
      title: "Nace James Watt en Greenock",
      description:
        "Cuentan que un escocés se quedó mirando una tetera y le salió la Revolución Industrial. Yo me quedé mirando una tetera el otro día y lo que me salió fue que llegué tarde al partido.",
      category: "escocia",
    },
  ],
  "01-25": [
    {
      year: 1759,
      title: "Nace Robert Burns, el poeta que le escribió a un embutido",
      description:
        "Cada 25 de enero, Escocia entera se pone falda, saca la gaita, le recita un poema a un haggis y luego se lo come mirándolo a los ojos. Y el raro soy yo por hablarle a la tele.",
      category: "escocia",
    },
  ],

  // === FEBRERO (Escocia) ===

  // === MARZO (Escocia) ===
  "03-03": [
    {
      year: 1847,
      title: "Nace Alexander Graham Bell en Edimburgo",
      description:
        "Un edimburgués inventa el teléfono. La primera llamada fue a su ayudante, que estaba en la habitación de al lado. Se inventó el teléfono y, en el mismo segundo, el no levantarse del sofá.",
      category: "escocia",
    },
  ],
  "03-04": [
    {
      year: 1890,
      title: "Se inaugura el Forth Bridge",
      description:
        "Cincuenta y tantas mil toneladas de acero para cruzar a Fife. ¿Y qué hay en Fife? Pues el otro lado del puente. Con eso ya merece la pena.",
      category: "escocia",
    },
  ],
  "03-13": [
    {
      year: 1873,
      title: "Se funda la Scottish Football Association",
      description:
        "Segunda federación de fútbol más antigua del mundo. La primera fue la inglesa. Un año antes ya habían jugado un partido, sin federación ni nada, a lo loco. Luego montaron los papeles para poder protestar.",
      category: "escocia",
    },
  ],
  "03-24": [
    {
      year: 1603,
      title: "Un escocés se queda con el trono de Inglaterra",
      description:
        "Jacobo VI de Escocia pasa a ser también Jacobo I de Inglaterra. Fue por uno y le pusieron dos. Como en el bar, pero con coronas.",
      category: "escocia",
    },
  ],

  // === ABRIL (Escocia) ===
  "04-06": [
    {
      year: 1320,
      title: "Declaración de Arbroath",
      description:
        "Los nobles escoceses le escriben una carta al Papa para decirle que son libres. En latín, con sellos de cera colgando por todas partes. Hoy sería un audio de siete minutos y el Papa lo pondría a doble velocidad.",
      category: "escocia",
    },
  ],

  // === MAYO (Escocia) ===
  "05-22": [
    {
      year: 1859,
      title: "Nace Arthur Conan Doyle en Edimburgo",
      description:
        "De Edimburgo. Creó a un detective que, por el barro de tus zapatos, sabe dónde has estado. Mi madre también. Y sin violín.",
      category: "escocia",
    },
  ],

  // === JUNIO (Escocia) ===
  "06-05": [
    {
      year: 1723,
      title: "Nace Adam Smith en Kirkcaldy",
      description:
        "De Kirkcaldy, padre de la economía. Habló de una mano invisible que lo ordena todo. En mi casa también hay una. Se lleva el mando, los calcetines de uno en uno y la última croqueta.",
      category: "escocia",
    },
  ],
  "06-11": [
    {
      year: 1978,
      title: "Golazo de Archie Gemmill vs Países Bajos",
      description:
        "Escocia 3-2 Países Bajos. Se fue de uno, de otro y de otro, y la picó por encima del portero. Tan bonito que en Trainspotting lo pusieron en medio de una escena que no podemos contar en horario infantil.",
      category: "escocia",
    },
  ],

  // === JULIO (Escocia) ===
  "07-05": [
    {
      year: 1996,
      title: "Nace la oveja Dolly en Edimburgo",
      description:
        "En Edimburgo clonan una oveja. Van unos científicos al campo escocés, donde hay siete millones de ovejas iguales, y dicen: «Falta una».",
      category: "escocia",
    },
  ],

  // === AGOSTO (Escocia) ===
  "08-24": [
    {
      year: 1947,
      title: "Primer Festival de Edimburgo",
      description:
        "Empieza el Festival de Edimburgo. La ciudad entera se llena de gente vestida de cosas. Fui a comprar leche y me aplaudieron. Me vine arriba e hice un bis.",
      category: "escocia",
    },
  ],
  "08-25": [
    {
      year: 1930,
      title: "Nace Sean Connery en Edimburgo",
      description:
        "De Fountainbridge. Antes de James Bond fue lechero en Edimburgo. Imagínese abrir la puerta en bata y encontrarse eso con una botella de medio litro. Agitada, no batida.",
      category: "escocia",
    },
  ],

  // === SEPTIEMBRE (Escocia) ===
  "09-04": [
    {
      year: 1964,
      title: "Se inaugura el Forth Road Bridge",
      description:
        "Ya había un puente, precioso, y pusieron otro al lado. En 2017 pusieron un tercero. Tres puentes juntos. En Escocia no tiran nada: compran otro y ese se guarda por si vienen visitas.",
      category: "escocia",
    },
  ],

  // === OCTUBRE (Escocia) ===
  "10-09": [
    {
      year: 2004,
      title: "Se inaugura el Parlamento escocés en Holyrood",
      description:
        "Lo diseñó Enric Miralles, un catalán, tres años tarde y diez veces más caro. Los escoceses, que miran el recibo del pan, lo pagaron. Todavía se oye el suspiro si hay poco viento.",
      category: "escocia",
    },
  ],
  "10-31": [
    {
      year: 0,
      title: "Samhain: Halloween nació en Escocia",
      description:
        "Antes de las calabazas, los niños escoceses vaciaban un nabo y le ponían una vela. Un nabo. ¿Usted ha intentado vaciar un nabo? Eso sí que da miedo.",
      category: "escocia",
    },
  ],

  // === NOVIEMBRE (Escocia) ===
  "11-30": [
    {
      year: 1872,
      title: "St Andrew's Day y el primer partido internacional de fútbol",
      description:
        "Escocia e Inglaterra juegan en Glasgow el primer partido internacional de la historia. 0-0. Ciento y pico años de fútbol por delante y empezaron con un 0-0. Hay que tener confianza en el producto.",
      category: "escocia",
    },
  ],

  // === DICIEMBRE (Escocia) ===
  "12-06": [
    {
      year: 1768,
      title: "Primera edición de la Encyclopaedia Britannica en Edimburgo",
      description:
        "En Edimburgo sacan la Enciclopedia Británica. Tres tomos con todo el saber humano. En el artículo «mujer» ponía: «la hembra del hombre». Fin. Se fueron a comer.",
      category: "escocia",
    },
  ],
};

/**
 * Obtiene las efemérides para una fecha concreta.
 * @param date - Fecha para buscar (por defecto, hoy)
 * @param locale - Idioma de los textos
 * @returns Array de efemérides para ese día, o un fallback chanante
 */
export function getEfemeridesForDate(
  date: Date = new Date(),
  locale: Locale = "es",
): Efemeride[] {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const key = `${month}-${day}`;

  const events = (EFEMERIDES[key] ?? []).map((e, i) =>
    locale === "en" ? { ...e, ...EFEMERIDES_EN[key]?.[i] } : e,
  );
  const more = (MORE_EFEMERIDES[key] ?? []).map((e) => ({
    year: e.year,
    category: e.category,
    ...e[locale],
  }));
  if (events.length + more.length > 0) {
    return [...events, ...more];
  }

  // Fallback: show Scotland-themed content for the current month
  const fallback = EFEMERIDES_FALLBACKS[date.getMonth()];
  return [
    locale === "en"
      ? { ...fallback, ...EFEMERIDES_FALLBACKS_EN[date.getMonth()] }
      : fallback,
  ];
}

/**
 * Emoji para cada categoría de efeméride
 */
export function getCategoryEmoji(category: Efemeride["category"]): string {
  const emojis: Record<Efemeride["category"], string> = {
    titulo: "🏆",
    gol: "⚽",
    fichaje: "✍️",
    fundacion: "🏛️",
    anecdota: "📖",
    europa: "🌍",
    cumple: "🎂",
    escocia: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    curiosidad: "🤪",
  };
  return emojis[category];
}

/**
 * Etiqueta para cada categoría
 */
export function getCategoryLabel(
  category: Efemeride["category"],
  locale: Locale = "es",
): string {
  if (locale === "en") {
    const english: Record<Efemeride["category"], string> = {
      titulo: "Trophy",
      gol: "Great goal",
      fichaje: "Signing",
      fundacion: "Foundation",
      anecdota: "Pure Betis",
      europa: "Europe",
      cumple: "Birthday",
      escocia: "Scotland",
      curiosidad: "Random",
    };
    return english[category];
  }
  const labels: Record<Efemeride["category"], string> = {
    titulo: "Título",
    gol: "Golazo",
    fichaje: "Fichaje",
    fundacion: "Fundación",
    anecdota: "Bético",
    europa: "Europa",
    cumple: "Cumpleaños",
    escocia: "Escocia",
    curiosidad: "Cosas que pasan",
  };
  return labels[category];
}
