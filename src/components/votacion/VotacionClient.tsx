"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import StyleMockup from "@/components/votacion/StyleMockup";
import {
  COMMENT_TARGETS,
  DOMAIN_OPTIONS,
  ITEM_OPTIONS,
  STYLE_OPTIONS,
} from "@/lib/votacion/options";
import type { Ballot, Results } from "@/lib/votacion/store";

type Status = "loading" | "ready" | "unconfigured" | "error";

type ApiReply = {
  success: boolean;
  configured?: boolean;
  closed?: boolean;
  results?: Results;
  mine?: Ballot | null;
  error?: string;
};

const NAME_KEY = "votacion_nombre";
const EMPTY_BALLOT: Ballot = { name: "", style: null, domain: null, items: {} };

const dateFmt = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

function readStoredName(): string {
  try {
    return window.localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export default function VotacionClient() {
  const [status, setStatus] = useState<Status>("loading");
  const [closed, setClosed] = useState(false);
  const [results, setResults] = useState<Results | null>(null);
  const [ballot, setBallot] = useState<Ballot>(EMPTY_BALLOT);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [target, setTarget] = useState("general");
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");
  const [sendingComment, setSendingComment] = useState(false);

  const pending = useRef<Ballot | null>(null);
  // The last ballot the server confirmed; the UI falls back to it when a
  // save fails, so an unsaved choice never shows as "Tu voto".
  const acked = useRef<Ballot>(EMPTY_BALLOT);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlight = useRef(false);

  const applyReply = useCallback((reply: ApiReply, keepBallot: boolean) => {
    if (reply.configured === false) {
      setStatus("unconfigured");
      setClosed(Boolean(reply.closed));
      return;
    }
    setClosed(Boolean(reply.closed));
    if (reply.results) setResults(reply.results);
    if (!keepBallot && reply.mine) {
      acked.current = reply.mine;
      setBallot(reply.mine);
    }
    setStatus("ready");
  }, []);

  useEffect(() => {
    setName(readStoredName());
    let cancelled = false;
    fetch("/api/votacion", { cache: "no-store" })
      .then(async (res) => {
        const reply = (await res.json()) as ApiReply;
        if (cancelled) return;
        if (!res.ok || !reply.success) {
          setStatus("error");
          return;
        }
        applyReply(reply, false);
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [applyReply]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const post = useCallback(
    async (payload: unknown): Promise<ApiReply | null> => {
      try {
        const res = await fetch("/api/votacion", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const reply = (await res.json()) as ApiReply;
        if (!res.ok || !reply.success) {
          setNotice(reply.error ?? "No se ha podido guardar.");
          if (res.status === 403) setClosed(true);
          return null;
        }
        return reply;
      } catch {
        setNotice("No se ha podido guardar. Comprueba la conexión.");
        return null;
      }
    },
    [],
  );

  const flush = useCallback(async () => {
    if (inFlight.current || !pending.current) return;
    const toSend = pending.current;
    pending.current = null;
    inFlight.current = true;
    setSaving(true);
    const reply = await post({ type: "ballot", ballot: toSend });
    inFlight.current = false;
    if (reply) {
      acked.current = toSend;
      applyReply(reply, true);
      if (!pending.current) setNotice("Voto guardado");
    } else if (!pending.current) {
      // Nothing newer is queued: show what is actually saved.
      setBallot(acked.current);
    }
    if (pending.current) {
      void flush();
    } else {
      setSaving(false);
    }
  }, [post, applyReply]);

  const changeBallot = (next: Ballot) => {
    setBallot(next);
    pending.current = { ...next, name: name.trim() };
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), 400);
  };

  const canVote = status === "ready" && !closed;

  const pickStyle = (id: string) =>
    changeBallot({ ...ballot, style: ballot.style === id ? null : id });
  const pickDomain = (id: string) =>
    changeBallot({ ...ballot, domain: ballot.domain === id ? null : id });
  const voteItem = (id: string, value: 1 | -1) => {
    const items = { ...ballot.items };
    if (items[id] === value) delete items[id];
    else items[id] = value;
    changeBallot({ ...ballot, items });
  };

  const saveName = (value: string) => {
    setName(value);
    try {
      window.localStorage.setItem(NAME_KEY, value);
    } catch {
      // Private mode: the name just isn't remembered.
    }
  };

  const sendComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !canVote) return;
    setSendingComment(true);
    const reply = await post({
      type: "comment",
      comment: { name: name.trim(), target, text, website },
    });
    setSendingComment(false);
    if (reply) {
      applyReply(reply, true);
      setText("");
      setNotice("Comentario publicado");
    }
  };

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 3500);
    return () => clearTimeout(t);
  }, [notice]);

  const leader = (counts: Record<string, number> | undefined) => {
    if (!counts) return null;
    const entries = Object.entries(counts);
    const max = Math.max(0, ...entries.map(([, n]) => n));
    const top = entries.filter(([, n]) => n === max && max > 0);
    return top.length === 1 ? top[0][0] : null;
  };
  const styleLeader = leader(results?.styles);
  const domainLeader = leader(results?.domains);
  const targetLabel = (id: string) =>
    COMMENT_TARGETS.find((t) => t.id === id)?.label ?? "General";

  const statusText = (() => {
    if (status === "loading") return "Cargando los votos…";
    if (status === "unconfigured")
      return "La votación todavía no está activa. Puedes ver las propuestas mientras tanto.";
    if (status === "error")
      return "No se pueden cargar los votos ahora mismo. Vuelve a intentarlo en un rato.";
    if (closed)
      return "La votación está cerrada. Gracias a todos por participar.";
    return "No hace falta registrarse. Tu voto se guarda en este navegador y puedes cambiarlo cuando quieras.";
  })();

  const pickBtn = (active: boolean) =>
    `w-full rounded-lg border-2 border-betis-verde px-4 py-3 font-display uppercase tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
      active
        ? "bg-betis-verde text-white"
        : "text-betis-verde-dark hover:bg-betis-verde-pale"
    }`;

  return (
    <div className="min-h-screen bg-betis-verde-pale/40">
      <section className="relative bg-scotland-navy pb-12 pt-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm uppercase tracking-[0.14em] text-betis-oro">
            Peña Bética Escocesa · No busques más que no hay
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
            ¿Cómo queremos la nueva web de la peña?
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">
            Elige un estilo, vota las ideas, escoge la dirección web y deja tus
            comentarios. No hace falta cuenta: entra, vota y listo.
          </p>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-2.5"
          style={{
            background:
              "repeating-linear-gradient(90deg, #048d47 0 22px, #ffffff 22px 44px)",
          }}
          aria-hidden="true"
        />
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-betis-verde/20 py-6 sm:flex-row sm:items-end sm:justify-between">
          <p
            className={`max-w-2xl text-sm ${
              status === "ready" && !closed
                ? "text-gray-600"
                : "rounded-md bg-betis-oro/20 px-3 py-2 text-scotland-navy"
            }`}
            role="status"
          >
            {statusText}
          </p>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="votacion-nombre"
              className="text-sm font-semibold text-scotland-navy"
            >
              Tu nombre (opcional)
            </label>
            <input
              id="votacion-nombre"
              value={name}
              maxLength={40}
              onChange={(e) => saveName(e.target.value)}
              onBlur={() => {
                if (canVote && results) changeBallot(ballot);
              }}
              placeholder="Para saber quién ha votado"
              className="w-64 max-w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-betis-verde focus:outline-none"
            />
          </div>
        </div>
        {results && (
          <p className="pt-4 text-sm text-gray-600">
            {results.voters === 0
              ? "Nadie ha votado todavía. Empieza tú."
              : `${plural(results.voters, "persona ha", "personas han")} votado.`}
          </p>
        )}

        {/* Paso 1: estilo */}
        <section className="py-10" aria-labelledby="h-estilo">
          <p className="font-display text-sm uppercase tracking-[0.12em] text-betis-verde-dark">
            Paso 1 · Un voto por persona
          </p>
          <h2
            id="h-estilo"
            className="mt-1 font-display text-3xl font-black uppercase text-scotland-navy sm:text-4xl"
          >
            Elige el estilo
          </h2>
          <p className="mt-2 max-w-2xl text-gray-600">
            Cuatro direcciones para la portada. Los móviles son bocetos; pulsa
            en cada uno para ver la portada completa con datos de ejemplo.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STYLE_OPTIONS.map((o) => {
              const mine = ballot.style === o.id;
              const count = results?.styles[o.id] ?? 0;
              return (
                <article
                  key={o.id}
                  className={`flex flex-col gap-3 rounded-xl border bg-white p-4 ${
                    mine
                      ? "border-betis-verde ring-2 ring-betis-verde"
                      : "border-gray-200"
                  }`}
                >
                  <Link
                    href={`/votacion/estilos/${o.id}`}
                    className="flex justify-center rounded-lg bg-betis-verde-light px-2 py-4 transition-opacity hover:opacity-90"
                    aria-label={`Ver la portada completa: ${o.name}`}
                  >
                    <StyleMockup id={o.id} />
                  </Link>
                  <Link
                    href={`/votacion/estilos/${o.id}`}
                    className="text-sm font-semibold text-betis-verde-dark underline underline-offset-4 hover:text-betis-verde"
                  >
                    Ver la portada completa →
                  </Link>
                  <h3 className="flex flex-wrap items-baseline justify-between gap-2 font-display text-xl font-bold uppercase text-scotland-navy">
                    {o.name}
                    {styleLeader === o.id && (
                      <span className="rounded-full bg-betis-oro/25 px-2 py-0.5 font-body text-xs font-bold normal-case text-scotland-navy">
                        Va ganando
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-800">{o.pitch}</p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600">
                    {o.changes.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <p className="border-t border-dashed border-gray-200 pt-2 text-sm text-gray-600">
                    <b className="text-gray-900">Ideal si</b> {o.ideal}
                  </p>
                  <div className="mt-auto space-y-2">
                    <button
                      type="button"
                      aria-pressed={mine}
                      disabled={!canVote}
                      onClick={() => pickStyle(o.id)}
                      className={pickBtn(mine)}
                    >
                      {mine ? "✓ Tu voto" : "Votar este estilo"}
                    </button>
                    <p className="text-sm text-gray-600">
                      <span className="font-display text-xl text-scotland-navy">
                        {count}
                      </span>{" "}
                      {count === 1 ? "voto" : "votos"}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Paso 2: ideas */}
        <section className="py-10" aria-labelledby="h-ideas">
          <p className="font-display text-sm uppercase tracking-[0.12em] text-betis-verde-dark">
            Paso 2 · Vota cada idea
          </p>
          <h2
            id="h-ideas"
            className="mt-1 font-display text-3xl font-black uppercase text-scotland-navy sm:text-4xl"
          >
            Ideas para simplificar
          </h2>
          <p className="mt-2 max-w-2xl text-gray-600">
            Valen con cualquier estilo. Marca «Sí» o «No»; pulsa otra vez para
            quitar tu voto.
          </p>
          <div className="mt-6 space-y-3">
            {ITEM_OPTIONS.map((o) => {
              const v = ballot.items[o.id];
              const t = results?.items[o.id] ?? { si: 0, no: 0 };
              const total = t.si + t.no;
              return (
                <article
                  key={o.id}
                  className="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-[1fr_auto]"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold uppercase text-scotland-navy">
                      {o.title}
                    </h3>
                    <p className="text-sm text-gray-600">{o.text}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-pressed={v === 1}
                      disabled={!canVote}
                      onClick={() => voteItem(o.id, 1)}
                      className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold disabled:opacity-50 ${
                        v === 1
                          ? "border-betis-verde bg-betis-verde text-white"
                          : "border-gray-200 hover:border-betis-verde"
                      }`}
                    >
                      Sí <span className="font-normal opacity-80">{t.si}</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={v === -1}
                      disabled={!canVote}
                      onClick={() => voteItem(o.id, -1)}
                      className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold disabled:opacity-50 ${
                        v === -1
                          ? "border-red-700 bg-red-700 text-white"
                          : "border-gray-200 hover:border-betis-verde"
                      }`}
                    >
                      No <span className="font-normal opacity-80">{t.no}</span>
                    </button>
                  </div>
                  <div
                    className="flex h-1.5 overflow-hidden rounded-full bg-gray-200 sm:col-span-2"
                    aria-hidden="true"
                  >
                    <span
                      className="bg-betis-verde"
                      style={{ width: total ? `${(t.si / total) * 100}%` : 0 }}
                    />
                    <span
                      className="bg-red-700"
                      style={{ width: total ? `${(t.no / total) * 100}%` : 0 }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Paso 3: dominio */}
        <section className="py-10" aria-labelledby="h-dominio">
          <p className="font-display text-sm uppercase tracking-[0.12em] text-betis-verde-dark">
            Paso 3 · Un voto por persona
          </p>
          <h2
            id="h-dominio"
            className="mt-1 font-display text-3xl font-black uppercase text-scotland-navy sm:text-4xl"
          >
            Elige la dirección web
          </h2>
          <p className="mt-2 max-w-2xl text-gray-600">
            Hoy la web está en betis-escocia.vercel.app, que no es fácil de
            recordar. ¿Qué dominio propio prefieres?
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DOMAIN_OPTIONS.map((o) => {
              const mine = ballot.domain === o.id;
              const count = results?.domains[o.id] ?? 0;
              const dot = o.id.indexOf(".");
              return (
                <article
                  key={o.id}
                  className={`flex flex-col gap-3 rounded-xl border bg-white p-4 ${
                    mine
                      ? "border-betis-verde ring-2 ring-betis-verde"
                      : "border-gray-200"
                  }`}
                >
                  <p className="break-all font-mono text-lg font-bold text-scotland-navy">
                    {o.id.slice(0, dot)}
                    <span className="whitespace-nowrap text-betis-verde-dark">
                      {o.id.slice(dot)}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-full bg-betis-verde-light px-2 py-0.5 text-betis-verde-dark">
                      Libre
                    </span>
                    <span className="rounded-full border border-gray-200 px-2 py-0.5 text-gray-600">
                      {o.price}
                    </span>
                    {domainLeader === o.id && (
                      <span className="rounded-full bg-betis-oro/25 px-2 py-0.5 text-scotland-navy">
                        Va ganando
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{o.why}</p>
                  <div className="mt-auto space-y-2">
                    <button
                      type="button"
                      aria-pressed={mine}
                      disabled={!canVote}
                      onClick={() => pickDomain(o.id)}
                      className={pickBtn(mine)}
                    >
                      {mine ? "✓ Tu voto" : "Votar este dominio"}
                    </button>
                    <p className="text-sm text-gray-600">
                      <span className="font-display text-xl text-scotland-navy">
                        {count}
                      </span>{" "}
                      {count === 1 ? "voto" : "votos"}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-4 max-w-3xl text-sm text-gray-600">
            Todos estaban libres el 2 de diciembre de 2026, pero alguien podría
            registrarlos antes que nosotros. Los precios son orientativos.
          </p>
        </section>

        {/* Comentarios */}
        <section className="py-10" aria-labelledby="h-comentarios">
          <p className="font-display text-sm uppercase tracking-[0.12em] text-betis-verde-dark">
            Paso 4 · Opcional
          </p>
          <h2
            id="h-comentarios"
            className="mt-1 font-display text-3xl font-black uppercase text-scotland-navy sm:text-4xl"
          >
            Comentarios e ideas
          </h2>
          <p className="mt-2 max-w-2xl text-gray-600">
            ¿Algo que añadir, otra idea u otro dominio? Escríbelo aquí. Los
            comentarios son públicos para quien tenga el enlace.
          </p>

          <form
            onSubmit={sendComment}
            className="mt-6 grid gap-3 rounded-xl border-2 border-dashed border-betis-verde bg-white p-4"
          >
            <div className="grid gap-1">
              <label
                htmlFor="votacion-sobre"
                className="text-sm font-semibold text-scotland-navy"
              >
                Sobre
              </label>
              <select
                id="votacion-sobre"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="max-w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                {COMMENT_TARGETS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-1">
              <label
                htmlFor="votacion-texto"
                className="text-sm font-semibold text-scotland-navy"
              >
                Comentario
              </label>
              <textarea
                id="votacion-texto"
                value={text}
                maxLength={1000}
                rows={3}
                onChange={(e) => setText(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-betis-verde focus:outline-none"
              />
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="votacion-web">No rellenes este campo</label>
              <input
                id="votacion-web"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-gray-500">
                {name.trim()
                  ? `Se publicará como «${name.trim()}».`
                  : "Sin nombre se publicará como «Anónimo»."}
              </p>
              <button
                type="submit"
                disabled={!canVote || !text.trim() || sendingComment}
                className="rounded-lg bg-betis-verde px-5 py-2 font-semibold text-white hover:bg-betis-verde-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sendingComment ? "Enviando…" : "Publicar comentario"}
              </button>
            </div>
          </form>

          <div className="mt-6 space-y-3">
            {results && results.comments.length === 0 && (
              <p className="text-sm italic text-gray-500">
                Nadie ha comentado todavía.
              </p>
            )}
            {results?.comments.map((c) => (
              <article
                key={c.id}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <p className="flex flex-wrap items-baseline gap-x-3 text-xs text-gray-500">
                  <b className="text-sm text-scotland-navy">
                    {c.name || "Anónimo"}
                  </b>
                  <span>{targetLabel(c.target)}</span>
                  <span>{dateFmt.format(new Date(c.at))}</span>
                </p>
                <p className="mt-1 whitespace-pre-wrap break-words text-gray-800">
                  {c.text}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      {(notice || saving) && (
        <div
          className="fixed bottom-4 left-1/2 z-50 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-lg bg-scotland-navy px-4 py-2 text-sm text-white shadow-lg"
          role="status"
        >
          {saving ? "Guardando…" : notice}
        </div>
      )}
    </div>
  );
}
