import Image from "next/image";
import {
  HISTORY,
  ORIGIN_STORY,
  PUB,
  SAMPLE_NEXT_MATCH as M,
  SIMPLE_NAV,
  SOCIALS,
} from "@/lib/votacion/sampleData";

// Stand-ins for real photos from the peña's Instagram.
const PHOTOS = [
  {
    caption: "Final de Copa en el Polwarth",
    tone: "from-[#3a6b4f] to-[#0e2a1c]",
    tilt: "-rotate-3",
  },
  {
    caption: "Derbi de 2024",
    tone: "from-[#d4af37] to-[#7a5b12]",
    tilt: "rotate-2",
  },
  {
    caption: "Comida de aniversario",
    tone: "from-[#4f6d8f] to-[#0b1426]",
    tilt: "-rotate-1",
  },
  {
    caption: "Visita de béticos de Cádiz",
    tone: "from-[#8aa37f] to-[#2f4a2a]",
    tilt: "rotate-3",
  },
];

function Polaroid({ caption, tone, tilt }: (typeof PHOTOS)[number]) {
  return (
    <figure className={`bg-white p-3 shadow-lg ${tilt}`}>
      <div
        className={`flex aspect-[4/3] items-end bg-gradient-to-br ${tone} p-2 text-[10px] uppercase tracking-widest text-white/60`}
      >
        Foto de ejemplo
      </div>
      <figcaption className="mt-2 font-accent text-sm italic leading-tight text-gray-700">
        {caption}
      </figcaption>
    </figure>
  );
}

/**
 * "Álbum de la peña": the people first. Photos and members' stories lead;
 * fixtures and the table step back to a single strip.
 */
export default function AlbumPreview() {
  return (
    <div className="min-h-screen bg-[#eaf3ec] text-[#1f2a24]">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-5">
        <Image
          src="/images/logo_no_texto.jpg"
          alt=""
          width={40}
          height={40}
          className="rounded-full"
        />
        <span className="font-display text-lg font-bold uppercase text-betis-verde-dark">
          Peña Bética Escocesa
        </span>
        <nav className="ml-auto hidden gap-6 text-sm font-semibold md:flex">
          {SIMPLE_NAV.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-6 lg:grid-cols-2">
        <div>
          <p className="font-accent text-xl italic text-scotland-navy">
            ¡ven a conocernos!
          </p>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.95] text-betis-verde-dark sm:text-6xl">
            Desde 2010 viendo al Betis en Edimburgo
          </h1>
          <p className="mt-5 max-w-lg text-lg">{ORIGIN_STORY}</p>
        </div>
        <div className="grid grid-cols-2 gap-5 px-2">
          {PHOTOS.map((p) => (
            <Polaroid key={p.caption} {...p} />
          ))}
        </div>
      </section>

      {/* Next match, as a strip */}
      <section className="bg-betis-verde text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-4">
          <span className="font-display uppercase tracking-wider text-betis-oro-light">
            Próximo partido
          </span>
          <span className="font-display text-xl uppercase">
            {M.home} – {M.away}
          </span>
          <span>
            {M.dayLong}, {M.time} · {PUB.name}
          </span>
          <span className="ml-auto text-sm underline underline-offset-4">
            Todos los partidos
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-4xl font-bold uppercase text-betis-verde-dark">
          Historias de la peña
        </h2>
        <p className="mt-2 max-w-2xl">
          Cada bético que pasa por el Polwarth trae su historia. Estas tarjetas
          se llenarían con las vuestras.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            "¿Cómo llegaste a Escocia?",
            "Tu partido más recordado en el Polwarth",
            "La primera vez que viniste a la peña",
          ].map((q) => (
            <article
              key={q}
              className="border-l-4 border-betis-verde bg-white p-5 shadow-sm"
            >
              <p className="font-accent text-lg italic text-betis-verde-dark">
                Tu historia aquí
              </p>
              <h3 className="mt-2 font-semibold">{q}</h3>
              <p className="mt-2 text-sm text-gray-600">
                Unas líneas y una foto. La publicamos con tu nombre o sin él,
                como prefieras.
              </p>
            </article>
          ))}
        </div>
        <a
          href={SOCIALS[1].href}
          className="mt-8 inline-block rounded-full bg-scotland-navy px-6 py-3 font-semibold text-white hover:bg-betis-verde-dark"
        >
          Mándanos tu historia por Instagram
        </a>
      </section>

      <section className="border-t border-dashed border-[#9db8a6]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3">
          {HISTORY.map((h) => (
            <div key={h.year}>
              <p className="font-accent text-3xl italic text-betis-verde-dark">
                {h.year}
              </p>
              <p className="mt-1">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-scotland-navy text-white/70">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-6 text-sm">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-white">
              {s.label}
            </a>
          ))}
          <span className="ml-auto">
            {PUB.name}, {PUB.street}, {PUB.city}
          </span>
        </div>
      </footer>
    </div>
  );
}
