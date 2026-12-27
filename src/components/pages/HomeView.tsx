import Link from "next/link";
import dynamic from "next/dynamic";
import Thistle from "@/components/Thistle";
import NextMatchCard from "@/components/home/NextMatchCard";
import StandingsSnippet from "@/components/home/StandingsSnippet";
import { INSTAGRAM, JOIN_STEPS, PUB } from "@/lib/constants/pena";
import { ROUTES, type Locale } from "@/lib/i18n/locale";

const BetisEfemerides = dynamic(
  () => import("@/components/widgets/BetisEfemerides"),
  {
    loading: () => (
      <div className="h-48 animate-pulse rounded-lg bg-white shadow-sm" />
    ),
  },
);

const stepTones = [
  "border-tartan-green bg-tartan-green",
  "border-tartan-blue bg-tartan-blue",
  "border-tartan-purple bg-tartan-purple",
];

const TEXT = {
  es: {
    badge: "Edimburgo · desde 2010",
    title: "Béticos en Escocia",
    motto: "No busques más que no hay",
    intro: `Vemos todos los partidos del Betis en el ${PUB.name}. Sin cuotas, sin reservas y con los niños bienvenidos.`,
    visit: "¿Vienes de visita?",
    club: "Conoce la peña",
    onThisDay: "Tal día como hoy",
    join: "Únete en tres pasos",
    photos: "Fotos de la peña",
    photosText:
      "Partidos en el Polwarth, celebraciones y visitas de béticos de todas partes. Las subimos a Instagram.",
    photosLink: "Ver fotos en Instagram",
  },
  en: {
    badge: "Edinburgh · since 2010",
    title: "Real Betis in Scotland",
    motto: "No busques más que no hay",
    intro: `We are the Real Betis supporters club in Edinburgh, and we watch every match at the ${PUB.name}. No fees, no booking, and children are welcome.`,
    visit: "Visiting Edinburgh?",
    club: "Meet the club",
    onThisDay: "On this day",
    join: "Join in three steps",
    photos: "Club photos",
    photosText:
      "Matches at the Polwarth, celebrations and visits from Betis fans from all over. We post them on Instagram.",
    photosLink: "See photos on Instagram",
  },
};

export default function HomeView({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <>
      {/* Hero: the tartan frames who we are and the next match. */}
      <section className="bg-tartan">
        <div className="mx-auto grid max-w-6xl items-center gap-5 px-4 py-8 sm:px-6 md:grid-cols-[1.1fr_1fr] md:py-14">
          <div className="rounded-lg bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center gap-3">
              <Thistle className="h-11 w-11" />
              <span className="rounded bg-tartan-purple px-2.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-white">
                {t.badge}
              </span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.95] sm:text-6xl">
              {t.title}
            </h1>
            <p
              lang="es"
              className="mt-2 text-xl font-semibold italic text-tartan-purple"
            >
              {t.motto}
            </p>
            <p className="mt-3 max-w-md text-tartan-muted sm:text-lg">
              {t.intro}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href={ROUTES.visit[locale]}
                className="rounded bg-tartan-green px-5 py-2.5 font-display font-bold uppercase tracking-wide text-white hover:opacity-90"
              >
                {t.visit}
              </Link>
              <Link
                href={ROUTES.club[locale]}
                className="rounded border-2 border-tartan-blue px-5 py-2.5 font-display font-bold uppercase tracking-wide text-tartan-blue hover:bg-tartan-page"
              >
                {t.club}
              </Link>
            </div>
          </div>
          <NextMatchCard />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:px-6 md:grid-cols-2 md:items-start">
        <StandingsSnippet />
        <div>
          <h2 className="mb-3 font-display text-2xl font-bold uppercase">
            {t.onThisDay}
          </h2>
          <BetisEfemerides />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <h2 className="font-display text-3xl font-bold uppercase">{t.join}</h2>
        <ol className="mt-5 grid gap-5 md:grid-cols-3">
          {JOIN_STEPS[locale].map((s, i) => {
            const [border, bg] = stepTones[i].split(" ");
            return (
              <li
                key={s.title}
                className={`rounded-lg border-t-8 ${border} bg-white p-6 shadow-sm`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${bg} font-display text-lg font-bold text-white`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase">
                  {s.title}
                </h3>
                <p className="mt-1 text-tartan-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="bg-tartan-purple text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase">
              {t.photos}
            </h2>
            <p className="mt-1 max-w-xl text-white/85">{t.photosText}</p>
          </div>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start rounded bg-white px-5 py-2.5 font-display font-bold uppercase tracking-wide text-tartan-purple hover:bg-tartan-page md:self-auto"
          >
            {t.photosLink}
          </a>
        </div>
      </section>
    </>
  );
}
