import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { PUB, SOCIALS } from "@/lib/constants/pena";
import { ROUTES, type Locale } from "@/lib/i18n/locale";

const TEXT = {
  es: {
    eyebrow: "Guía rápida",
    title: "¿Vienes de visita?",
    lede: "Todos los béticos son bienvenidos. Esto es lo que necesitas saber para ver el partido con nosotros en Edimburgo.",
    directions: "Cómo llegar",
    matches: "Próximos partidos",
    checkFirst: "Antes de venir, mira si hay novedades en",
    or: "o",
    faq: [
      {
        q: "¿Dónde?",
        a: `En el ${PUB.name}, ${PUB.street}, ${PUB.city}. Un pub de barrio en Polwarth, al suroeste del centro de Edimburgo.`,
      },
      {
        q: "¿Cuándo?",
        a: "En todos los partidos del Betis. Llega unos 15 minutos antes del comienzo. Ojo: en Escocia es una hora menos que en España.",
      },
      {
        q: "¿Hay que reservar o pagar?",
        a: "No. No hace falta reservar y no hay cuotas ni gastos. Solo lo que te tomes.",
      },
      {
        q: "¿Puedo ir con niños?",
        a: "Sí. Es un ambiente familiar y los niños son bienvenidos.",
      },
      {
        q: "¿Cómo os encuentro?",
        a: "Pregunta por los béticos en el pub. Si es tu primera vez, escríbenos antes por Facebook o Instagram.",
      },
      {
        q: "¿Y si no hablo español?",
        a: "No pasa nada: todos los béticos son bienvenidos. Tienes toda la web también en inglés.",
      },
    ],
  },
  en: {
    eyebrow: "Quick guide",
    title: "Visiting Edinburgh?",
    lede: "Every Betis fan is welcome. Here is what you need to know to watch the match with us in Edinburgh.",
    directions: "Directions",
    matches: "Upcoming matches",
    checkFirst: "Before you come, check for news on",
    or: "or",
    faq: [
      {
        q: "Where?",
        a: `At the ${PUB.name}, ${PUB.street}, ${PUB.city}. A neighbourhood pub in Polwarth, south-west of the city centre.`,
      },
      {
        q: "When?",
        a: "For every Betis match. Come about 15 minutes before kick-off. Remember that Scotland is one hour behind Spain.",
      },
      {
        q: "Do I need to book or pay?",
        a: "No. There is no booking, and there are no fees or costs. You only pay for what you drink.",
      },
      {
        q: "Can I bring children?",
        a: "Yes. It is family-friendly, and children are welcome.",
      },
      {
        q: "How do I find you?",
        a: "Ask for the Betis fans in the pub. If it is your first time, message us beforehand on Facebook or Instagram.",
      },
      {
        q: "What if I don't speak Spanish?",
        a: "No problem. We mostly speak Spanish, and everyone is welcome.",
      },
    ],
  },
};

export default function VisitView({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lede={t.lede} />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <dl className="space-y-4">
          {t.faq.map((f) => (
            <div key={f.q} className="rounded-lg bg-white p-5 shadow-sm">
              <dt className="font-display text-xl font-bold uppercase">
                {f.q}
              </dt>
              <dd className="mt-1 text-tartan-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
        <aside className="h-fit overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="bg-saltire h-20" aria-hidden="true" />
          <div className="border-l-8 border-tartan-green p-6">
            <p className="font-display text-2xl font-bold uppercase">
              {PUB.name}
            </p>
            <p className="text-tartan-muted">
              {PUB.street}
              <br />
              {PUB.city}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={PUB.maps}
                className="rounded bg-tartan-green px-4 py-2 text-center font-display font-bold uppercase tracking-wide text-white"
              >
                {t.directions}
              </a>
              <Link
                href={ROUTES.matches[locale]}
                className="rounded border-2 border-tartan-blue px-4 py-2 text-center font-display font-bold uppercase tracking-wide text-tartan-blue"
              >
                {t.matches}
              </Link>
            </div>
            <p className="mt-4 text-sm text-tartan-muted">
              {t.checkFirst}{" "}
              <a href={SOCIALS[0].href} className="underline">
                Facebook
              </a>{" "}
              {t.or}{" "}
              <a href={SOCIALS[1].href} className="underline">
                Instagram
              </a>
              .
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
