import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { JOIN_STEPS, PUB, pressLinks } from "@/lib/constants/pena";
import { ROUTES, type Locale } from "@/lib/i18n/locale";

const tones = ["bg-tartan-green", "bg-tartan-blue", "bg-tartan-purple"];

const TEXT = {
  es: {
    eyebrow: "Edimburgo",
    title: "La Peña",
    lede: "La primera peña oficial del Real Betis en Reino Unido. Si eres bético y estás en Escocia, este es tu sitio.",
    who: "Quiénes somos",
    whoText:
      "Desde 2010 hemos acogido a béticos de toda España que viven en Escocia, estudiantes de intercambio y turistas de paso. Hemos celebrado títulos, llorado derrotas y sabemos que el año que viene será el nuestro.",
    story: "Cómo empezó todo",
    where: "Dónde nos vemos",
    whereText:
      "Todos los partidos del Betis, desde 15 minutos antes del comienzo.",
    directions: "Cómo llegar",
    guide: "Guía para visitantes",
    join: "Únete en tres pasos",
  },
  en: {
    eyebrow: "Edinburgh",
    title: "The Club",
    lede: "The first official Real Betis supporters club (peña, in Spanish) in the UK. If you follow Betis and you are in Scotland, this is your place.",
    who: "Who we are",
    whoText:
      "Since 2010 we have welcomed Betis fans from all over Spain who live in Scotland, exchange students and passing tourists. We have celebrated trophies, cried over defeats, and we know that next year will be ours. We mostly speak Spanish, and everyone is welcome.",
    story: "How it all began",
    where: "Where we meet",
    whereText: "Every Betis match, from 15 minutes before kick-off.",
    directions: "Directions",
    guide: "Visitors' guide",
    join: "Join in three steps",
  },
};

export default function ClubView({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lede={t.lede} />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:items-start">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase">{t.who}</h2>
          <p className="mt-3 text-lg">{t.whoText}</p>
          <Link
            href={ROUTES.history[locale]}
            className="mt-3 inline-block font-semibold text-tartan-blue underline"
          >
            {t.story} →
          </Link>
          <ul className="mt-4 space-y-1 text-sm">
            {pressLinks(locale).map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-tartan-blue underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="bg-saltire h-20" aria-hidden="true" />
          <div className="border-l-8 border-tartan-green p-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-tartan-blue">
              {t.where}
            </p>
            <p className="mt-1 font-display text-3xl font-bold uppercase">
              {PUB.name}
            </p>
            <p className="text-tartan-muted">
              {PUB.street}, {PUB.city}
            </p>
            <p className="mt-2">{t.whereText}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PUB.maps}
                className="rounded bg-tartan-green px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-white"
              >
                {t.directions}
              </a>
              <Link
                href={ROUTES.visit[locale]}
                className="rounded border-2 border-tartan-blue px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-tartan-blue"
              >
                {t.guide}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6" id="unete">
        <h2 className="font-display text-3xl font-bold uppercase">{t.join}</h2>
        <ol className="mt-5 grid gap-5 md:grid-cols-3">
          {JOIN_STEPS[locale].map((s, i) => (
            <li key={s.title} className="rounded-lg bg-white p-6 shadow-sm">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full ${tones[i]} font-display text-lg font-bold text-white`}
              >
                {i + 1}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase">
                {s.title}
              </h3>
              <p className="mt-1 text-tartan-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
