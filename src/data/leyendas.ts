import type { Locale } from "@/lib/i18n/locale";

/**
 * Betis legends, one line each. Years are those in the first team. Keep to
 * facts that can be checked, and never put words in a player's mouth.
 */
export interface Legend {
  name: string;
  years: string;
  position: Record<Locale, string>;
  text: Record<Locale, string>;
}

export interface Era {
  years: Record<Locale, string>;
  title: Record<Locale, string>;
  players: Legend[];
}

export const ERAS: Era[] = [
  {
    years: { es: "1974–1989", en: "1974–1989" },
    title: { es: "Clásicos del Villamarín", en: "Villamarín classics" },
    players: [
      {
        name: "Julio Cardeñosa",
        years: "1974–1985",
        position: { es: "Centrocampista", en: "Midfielder" },
        text: {
          es: "Once temporadas de zurda fina y la Copa del 77.",
          en: "Eleven seasons of a cultured left foot, and the 1977 cup.",
        },
      },
      {
        name: "Rafael Gordillo",
        years: "1976–1985, 1992–1995",
        position: { es: "Lateral izquierdo", en: "Left-back" },
        text: {
          es: "Más de 400 partidos en verdiblanco, medias caídas y la Copa del 77.",
          en: "More than 400 games in green and white, socks round his ankles, and the 1977 cup.",
        },
      },
      {
        name: "Hipólito Rincón",
        years: "1981–1989",
        position: { es: "Delantero", en: "Striker" },
        text: {
          es: "Pichichi de la Liga en 1983 y 93 goles con el Betis.",
          en: "LaLiga's top scorer in 1983, with 93 goals for Betis.",
        },
      },
    ],
  },
  {
    years: { es: "1995–2010", en: "1995–2010" },
    title: { es: "La era dorada", en: "The golden era" },
    players: [
      {
        name: "Alfonso Pérez",
        years: "1995–2000, 2002–2005",
        position: { es: "Delantero", en: "Striker" },
        text: {
          es: "El goleador del equipo de los 90 y del gol en el 94 a Yugoslavia en la Eurocopa de 2000.",
          en: "The goalscorer of the 90s team, and of Spain's 94th-minute winner against Yugoslavia at Euro 2000.",
        },
      },
      {
        name: "Finidi George",
        years: "1996–2000",
        position: { es: "Extremo derecho", en: "Right winger" },
        text: {
          es: "Llegó campeón de Europa con el Ajax y jugó la final de Copa de 1997.",
          en: "Arrived as a European champion with Ajax and played in the 1997 cup final.",
        },
      },
      {
        name: "Capi",
        years: "1997–2010",
        position: { es: "Centrocampista", en: "Midfielder" },
        text: {
          es: "Trece años en el primer equipo y la Copa de 2005.",
          en: "Thirteen years in the first team, and the 2005 cup.",
        },
      },
      {
        name: "Denilson",
        years: "1998–2005",
        position: { es: "Extremo izquierdo", en: "Left winger" },
        text: {
          es: "El fichaje más caro del mundo en 1998. Sus bicicletas, gratis.",
          en: "The world's most expensive signing in 1998. The step-overs came free.",
        },
      },
      {
        name: "Juanito",
        years: "2000–2009",
        position: { es: "Defensa central", en: "Centre-back" },
        text: {
          es: "Casi 300 partidos, la Copa de 2005 y un gol en el Mundial de 2006.",
          en: "Almost 300 games, the 2005 cup and a goal at the 2006 World Cup.",
        },
      },
      {
        name: "Dani",
        years: "2001–2010",
        position: { es: "Delantero", en: "Striker" },
        text: {
          es: "Marcó el gol de la Copa de 2005 en la prórroga y el del 1-0 al Chelsea.",
          en: "Scored the extra-time winner in the 2005 cup final and the goal that beat Chelsea 1-0.",
        },
      },
      {
        name: "Marcos Assunção",
        years: "2002–2007",
        position: { es: "Centrocampista", en: "Midfielder" },
        text: {
          es: "Cada falta suya era medio gol. Campeón de Copa en 2005.",
          en: "Every one of his free kicks was half a goal. Cup winner in 2005.",
        },
      },
      {
        name: "Ricardo Oliveira",
        years: "2004–2006, 2009",
        position: { es: "Delantero", en: "Striker" },
        text: {
          es: "22 goles en la Liga que nos llevó a la Champions, y el primero de la final de Copa de 2005.",
          en: "22 goals in the league season that took us to the Champions League, and the first in the 2005 cup final.",
        },
      },
    ],
  },
  {
    years: { es: "2010–2018", en: "2010–2018" },
    title: { es: "Corazón verdiblanco", en: "Green-and-white heart" },
    players: [
      {
        name: "Rubén Castro",
        years: "2010–2018",
        position: { es: "Delantero", en: "Striker" },
        text: {
          es: "El máximo goleador de la historia del Betis.",
          en: "The top scorer in Betis history.",
        },
      },
      {
        name: "Beñat Etxebarria",
        years: "2010–2013",
        position: { es: "Centrocampista", en: "Midfielder" },
        text: {
          es: "Ascenso a Primera y faltas a la escuadra.",
          en: "Promotion to the top flight, and free kicks into the top corner.",
        },
      },
    ],
  },
  {
    years: { es: "2015–hoy", en: "2015–today" },
    title: { es: "El nuevo Betis", en: "The new Betis" },
    players: [
      {
        name: "Joaquín Sánchez",
        years: "2000–2006, 2015–2023",
        position: { es: "Extremo derecho", en: "Right winger" },
        text: {
          es: "El que más partidos ha jugado con el Betis. Dos Copas, 2005 y 2022.",
          en: "No one has played more games for Betis. Two cups, 2005 and 2022.",
        },
      },
      {
        name: "Sergio Canales",
        years: "2018–2023",
        position: { es: "Centrocampista", en: "Midfielder" },
        text: {
          es: "Debutó con la selección siendo del Betis y ganó la Copa de 2022.",
          en: "Won his first Spain cap as a Betis player, and the 2022 cup.",
        },
      },
      {
        name: "Nabil Fekir",
        years: "2019–2024",
        position: { es: "Mediapunta", en: "Attacking midfielder" },
        text: {
          es: "165 partidos, 29 goles y la Copa de 2022.",
          en: "165 games, 29 goals and the 2022 cup.",
        },
      },
      {
        name: "Borja Iglesias",
        years: "2019–2025",
        position: { es: "Delantero", en: "Striker" },
        text: {
          es: "El Panda. Suyo fue el gol que nos metió en la final de Copa de 2022.",
          en: "The Panda. His goal put us in the 2022 cup final.",
        },
      },
      {
        name: "Youssouf Sabaly",
        years: "2021–2025",
        position: { es: "Lateral derecho", en: "Right-back" },
        text: {
          es: "Internacional con Senegal y campeón de Copa en 2022.",
          en: "A Senegal international and 2022 cup winner.",
        },
      },
      {
        name: "Isco Alarcón",
        years: "2023–",
        position: { es: "Mediapunta", en: "Attacking midfielder" },
        text: {
          es: "Llegó sin equipo y acabó de capitán.",
          en: "Arrived without a club and ended up as captain.",
        },
      },
    ],
  },
];
