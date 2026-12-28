/**
 * Joaquín's best moments, shown as a short section of /historia (the peña
 * voted to fold the Joaquín page into Historia in December 2026).
 */
import type { Locale } from "@/lib/i18n/locale";

export interface JoaquinMoment {
  title: Record<Locale, string>;
  text: Record<Locale, string>;
  /** What to look for on YouTube. */
  videos: string;
}

export const JOAQUIN_MOMENTS: JoaquinMoment[] = [
  {
    title: { es: "El rey del confinamiento", en: "The king of lockdown" },
    text: {
      es: "En 2020, encerrado en casa como todos, se puso a contar chistes en Instagram.",
      en: "In 2020, stuck at home like everyone else, he told jokes on Instagram.",
    },
    videos: "joaquin betis instagram confinamiento 2020",
  },
  {
    title: { es: "El Hormiguero", en: "El Hormiguero" },
    text: {
      es: "Iba de invitado a la tele y salía de humorista.",
      en: "He went on the TV show as a guest and left as the comedian.",
    },
    videos: "joaquin betis el hormiguero",
  },
  {
    title: {
      es: "Campeón con cachondeo",
      en: "A champion with a sense of humour",
    },
    text: {
      es: "Copa del Rey de 2022, con 40 años y el micrófono en la mano.",
      en: "The 2022 Copa del Rey, aged 40 and with the microphone in his hand.",
    },
    videos: "joaquin betis copa del rey 2022 celebracion",
  },
  {
    title: { es: "La despedida", en: "The farewell" },
    text: {
      es: "Junio de 2023: el Villamarín en pie, entre lágrimas y carcajadas.",
      en: "June 2023: the Villamarín on its feet, between tears and laughter.",
    },
    videos: "joaquin despedida betis villamarin 2023",
  },
];
