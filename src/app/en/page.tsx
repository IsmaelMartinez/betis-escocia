import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { PUB, SOCIALS } from "@/lib/constants/pena";

export const metadata: Metadata = {
  title: "Real Betis supporters club in Edinburgh",
  description:
    "Peña Bética Escocesa: the Real Betis supporters club in Edinburgh. We watch every Betis match at the Polwarth Tavern. Everyone is welcome.",
  alternates: { languages: { es: "/", en: "/en" } },
};

const POINTS = [
  {
    title: "Every Betis match",
    text: `We watch every Real Betis game at the ${PUB.name}, ${PUB.street}. Come about 15 minutes before kick-off.`,
  },
  {
    title: "Free and family-friendly",
    text: "No membership fees and no booking. Children are welcome. You just need to turn up.",
  },
  {
    title: "Since 2010",
    text: "The first official Real Betis supporters club in the UK, recognised by LaLiga. We mostly speak Spanish, and everyone is welcome.",
  },
];

/** A short English page for partners, Scottish friends and visitors. */
export default function EnglishPage() {
  return (
    <div lang="en">
      <PageHeader
        eyebrow="Edinburgh · since 2010"
        title="Real Betis in Scotland"
        lede="Peña Bética Escocesa is the Real Betis supporters club in Edinburgh. Whoever you are, come and watch the match with us."
      />
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:px-6 md:grid-cols-3">
        {POINTS.map((p, i) => (
          <div
            key={p.title}
            className={`rounded-lg border-t-8 bg-white p-6 shadow-sm ${
              [
                "border-tartan-green",
                "border-tartan-blue",
                "border-tartan-purple",
              ][i]
            }`}
          >
            <h2 className="font-display text-2xl font-bold uppercase">
              {p.title}
            </h2>
            <p className="mt-2 text-tartan-muted">{p.text}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-wrap gap-2">
          <a
            href={PUB.maps}
            className="rounded bg-tartan-green px-5 py-2.5 font-display font-bold uppercase tracking-wide text-white"
          >
            Directions to the pub
          </a>
          <Link
            href="/partidos"
            hrefLang="es"
            className="rounded border-2 border-tartan-blue px-5 py-2.5 font-display font-bold uppercase tracking-wide text-tartan-blue"
          >
            Upcoming matches
          </Link>
          <a
            href={SOCIALS[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border-2 border-tartan-blue px-5 py-2.5 font-display font-bold uppercase tracking-wide text-tartan-blue"
          >
            Facebook group
          </a>
        </div>
        <p className="mt-4 text-sm text-tartan-muted">
          The rest of the site is in Spanish.{" "}
          <Link href="/" lang="es" hrefLang="es" className="underline">
            Ir a la web en español
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
