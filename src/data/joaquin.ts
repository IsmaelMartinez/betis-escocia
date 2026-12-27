/**
 * Joaquín's best moments, shown as a short section of /historia (the peña
 * voted to fold the Joaquín page into Historia in December 2026).
 */
import type { Locale } from "@/lib/i18n/locale";

export type MomentCategory =
  "instagram" | "tv" | "vestuario" | "prensa" | "copa" | "despedida";

export interface JoaquinMoment {
  id: number;
  category: MomentCategory;
  title: string;
  description: string;
  videoSearchQuery: string;
  year: string;
}

export const JOAQUIN_MOMENTS: JoaquinMoment[] = [
  {
    id: 1,
    category: "instagram",
    title: "El Rey del Confinamiento",
    description:
      "Durante el confinamiento de 2020, Joaquín se convirtió en el showman de España con sus directos de Instagram. Cientos de miles de personas conectaban cada noche para escuchar sus historias del vestuario, imitaciones de compañeros y chistes sobre la vida en cuarentena. Batió todos los récords de audiencia en España.",
    videoSearchQuery: "joaquin+sanchez+instagram+directo+confinamiento+2020",
    year: "2020",
  },
  {
    id: 2,
    category: "tv",
    title: "El Hormiguero",
    description:
      "Cada visita de Joaquín a El Hormiguero era un espectáculo. Pablo Motos no podía parar de reír. Desde imitaciones de compañeros hasta anécdotas del vestuario del Betis, Joaquín convertía cada entrevista en un monólogo de comedia que se hacía viral al instante.",
    videoSearchQuery: "joaquin+sanchez+betis+hormiguero+pablo+motos",
    year: "2019",
  },
  {
    id: 3,
    category: "vestuario",
    title: "Los Cumpleaños del Vestuario",
    description:
      "Ningún compañero se libraba de las celebraciones de cumpleaños made in Joaquín. Armado con una tarta y ganas de jaleo, sus emboscadas en el vestuario se compartían miles de veces en redes sociales. El equipo de comunicación del Betis lo sabía: Joaquín + cumpleaños = contenido viral garantizado.",
    videoSearchQuery: "joaquin+betis+vestuario+cumpleaños+tarta",
    year: "2018",
  },
  {
    id: 4,
    category: "prensa",
    title: "Ruedas de Prensa Memorables",
    description:
      "Los periodistas contaban los días para poder entrevistar a Joaquín. Sus ruedas de prensa eran más entretenidas que muchos shows de comedia. Lo que empezaba como análisis táctico terminaba siempre en carcajadas generales, con los reporteros luchando por mantener la compostura.",
    videoSearchQuery: "joaquin+sanchez+rueda+prensa+betis+chistes",
    year: "2017",
  },
  {
    id: 5,
    category: "copa",
    title: "Campeón con Cachondeo",
    description:
      "Cuando el Betis levantó la Copa del Rey en 2022 tras ganar al Valencia en los penaltis, Joaquín estaba en el centro de la fiesta. Con 40 años, bailando en el bus descapotable por Sevilla, micrófono en mano, liderando a medio millón de béticos en cantos y cánticos. Demostró que se puede levantar un título y hacer stand-up al mismo tiempo.",
    videoSearchQuery: "joaquin+betis+copa+del+rey+2022+celebracion",
    year: "2022",
  },
  {
    id: 6,
    category: "despedida",
    title: "La Despedida de la Leyenda",
    description:
      "Su ceremonia de despedida en el Villamarín en junio de 2023 fue puro Joaquín. 60.000 personas vinieron a decir adiós, y ni en su momento más emotivo pudo evitar hacer reír a todo el estadio. Una carrera que terminó exactamente como debía: entre lágrimas de emoción y carcajadas.",
    videoSearchQuery: "joaquin+sanchez+despedida+betis+villamarin+2023",
    year: "2023",
  },
];

/** English texts, by moment id. */
const JOAQUIN_MOMENTS_EN: Record<
  number,
  Pick<JoaquinMoment, "title" | "description">
> = {
  1: {
    title: "The King of Lockdown",
    description:
      "During the 2020 lockdown, Joaquín became Spain's favourite showman with his Instagram lives. Hundreds of thousands of people tuned in every night for dressing-room stories, impressions of his team-mates and jokes about life in quarantine. He broke every viewing record in Spain.",
  },
  2: {
    title: "El Hormiguero",
    description:
      "Every visit Joaquín made to the TV show El Hormiguero was an event. Its host, Pablo Motos, could not stop laughing. From impressions of team-mates to tales from the Betis dressing room, Joaquín turned every interview into a stand-up routine that went viral on the spot.",
  },
  3: {
    title: "Dressing-Room Birthdays",
    description:
      "No team-mate was safe from a birthday celebration made in Joaquín. Armed with a cake and in the mood for mischief, he staged dressing-room ambushes that were shared thousands of times on social media. The Betis media team knew it well: Joaquín + birthday = guaranteed viral content.",
  },
  4: {
    title: "Memorable Press Conferences",
    description:
      "Journalists counted the days until they could interview Joaquín. His press conferences were more fun than many comedy shows. What began as tactical analysis always ended in roars of laughter, with reporters struggling to keep a straight face.",
  },
  5: {
    title: "A Champion with a Sense of Humour",
    description:
      "When Betis lifted the Copa del Rey in 2022 after beating Valencia on penalties, Joaquín was at the heart of the party. At 40, he was dancing on the open-top bus through Seville, microphone in hand, leading half a million Betis fans in song. He proved you can lift a trophy and do stand-up at the same time.",
  },
  6: {
    title: "A Legend Says Goodbye",
    description:
      "His farewell at the Villamarín in June 2023 was pure Joaquín. 60,000 people came to say goodbye, and even at his most emotional moment he could not help making the whole stadium laugh. A career that ended exactly as it should: between tears and laughter.",
  },
};

export function joaquinMoments(locale: Locale): JoaquinMoment[] {
  return locale === "en"
    ? JOAQUIN_MOMENTS.map((m) => ({ ...m, ...JOAQUIN_MOMENTS_EN[m.id] }))
    : JOAQUIN_MOMENTS;
}
