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

  const step = (n: string, title: string, hint?: string, id?: string) => (
    <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-betis-verde font-display text-xs font-bold text-white">
        {n}
      </span>
      <h2
        id={id}
        className="font-display text-xl font-black uppercase text-scotland-navy"
      >
        {title}
      </h2>
      {hint && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  );

  const card = "rounded-xl border border-gray-200 bg-white p-4 sm:p-5";
  const leadChip = (
    <span className="rounded-full bg-betis-oro/25 px-1.5 py-0.5 text-[10px] font-bold uppercase text-scotland-navy">
      Va ganando
    </span>
  );
  const smallPick = (active: boolean) =>
    `rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
      active
        ? "border-betis-verde bg-betis-verde text-white"
        : "border-betis-verde/50 text-betis-verde-dark hover:bg-betis-verde-pale"
    }`;

  return (
    <div className="min-h-screen bg-betis-verde-pale/40">
      <section className="relative bg-scotland-navy pb-7 pt-7 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="font-display text-xs uppercase tracking-[0.14em] text-betis-oro">
            Peña Bética Escocesa · Votación
          </p>
          <h1 className="mt-1 font-display text-3xl font-black uppercase leading-none tracking-tight sm:text-4xl">
            ¿Cómo queremos la nueva web?
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Dos minutos y sin cuentas. Puedes cambiar tu voto cuando quieras.
          </p>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-2"
          style={{
            background:
              "repeating-linear-gradient(90deg, #048d47 0 22px, #ffffff 22px 44px)",
          }}
          aria-hidden="true"
        />
      </section>

      <div className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6">
        {!(status === "ready" && !closed) && (
          <p
            className="rounded-md bg-betis-oro/20 px-3 py-2 text-sm text-scotland-navy"
            role="status"
          >
            {statusText}
          </p>
        )}

        {/* 1. Nombre */}
        <section className={card} aria-labelledby="h-nombre">
          {step("1", "Tu nombre", "Opcional", "h-nombre")}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <input
              id="votacion-nombre"
              aria-label="Tu nombre (opcional)"
              value={name}
              maxLength={40}
              onChange={(e) => saveName(e.target.value)}
              onBlur={() => {
                if (canVote && results) changeBallot(ballot);
              }}
              placeholder="Para saber quién ha votado"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-betis-verde focus:outline-none sm:max-w-xs"
            />
            {results && (
              <p className="text-xs text-gray-500">
                {results.voters === 0
                  ? "Nadie ha votado todavía. Empieza tú."
                  : `${plural(results.voters, "persona ha", "personas han")} votado.`}
              </p>
            )}
          </div>
        </section>

        {/* 2. Estilo */}
        <section className={card} aria-labelledby="h-estilo">
          {step(
            "2",
            "Elige el diseño",
            "Pulsa un boceto para verlo en grande",
            "h-estilo",
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {STYLE_OPTIONS.map((o) => {
              const mine = ballot.style === o.id;
              const count = results?.styles[o.id] ?? 0;
              return (
                <article
                  key={o.id}
                  className={`flex min-w-0 flex-col rounded-lg border p-2 ${
                    mine
                      ? "border-betis-verde bg-betis-verde-pale ring-2 ring-betis-verde"
                      : "border-gray-200"
                  }`}
                >
                  <Link
                    href={`/votacion/estilos/${o.id}`}
                    className="flex justify-center overflow-hidden rounded-md bg-betis-verde-light py-2 transition-opacity hover:opacity-90"
                    aria-label={`Ver la portada completa: ${o.name}`}
                  >
                    <div className="[zoom:0.62]">
                      <div className="w-[210px]">
                        <StyleMockup id={o.id} />
                      </div>
                    </div>
                  </Link>
                  <h3 className="mt-2 flex flex-wrap items-center gap-1 font-display text-sm font-bold uppercase leading-tight text-scotland-navy">
                    {o.name}
                    {styleLeader === o.id && leadChip}
                  </h3>
                  <p className="mt-0.5 text-xs leading-snug text-gray-600">
                    {o.short}
                  </p>
                  <Link
                    href={`/votacion/estilos/${o.id}`}
                    className="mt-1 text-xs font-semibold text-betis-verde-dark underline underline-offset-2"
                  >
                    Ver completa →
                  </Link>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <button
                      type="button"
                      aria-pressed={mine}
                      aria-label={
                        mine ? `Tu voto: ${o.name}` : `Votar ${o.name}`
                      }
                      disabled={!canVote}
                      onClick={() => pickStyle(o.id)}
                      className={smallPick(mine)}
                    >
                      {mine ? "✓ Tu voto" : "Votar"}
                    </button>
                    <span className="text-xs tabular-nums text-gray-500">
                      {count} {count === 1 ? "voto" : "votos"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Dominio */}
        <section className={card} aria-labelledby="h-dominio">
          {step(
            "3",
            "Elige la dirección web",
            "Hoy: betis-escocia.vercel.app",
            "h-dominio",
          )}
          <ul className="divide-y divide-gray-100">
            {DOMAIN_OPTIONS.map((o) => {
              const mine = ballot.domain === o.id;
              const count = results?.domains[o.id] ?? 0;
              const dot = o.id.indexOf(".");
              return (
                <li
                  key={o.id}
                  className={`-mx-2 flex items-center gap-3 rounded-md px-2 py-2 ${
                    mine ? "bg-betis-verde-pale" : ""
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-1.5 font-mono text-sm font-bold text-scotland-navy">
                      <span className="break-all">
                        {o.id.slice(0, dot)}
                        <span className="text-betis-verde-dark">
                          {o.id.slice(dot)}
                        </span>
                      </span>
                      {domainLeader === o.id && leadChip}
                    </p>
                    <p className="text-xs text-gray-500">
                      {o.why} {o.price}.
                    </p>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-gray-500">
                    {count}
                  </span>
                  <button
                    type="button"
                    aria-pressed={mine}
                    aria-label={mine ? `Tu voto: ${o.id}` : `Votar ${o.id}`}
                    disabled={!canVote}
                    onClick={() => pickDomain(o.id)}
                    className={`shrink-0 ${smallPick(mine)}`}
                  >
                    {mine ? "✓ Tu voto" : "Votar"}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-[11px] text-gray-400">
            Todos estaban libres el 2 de diciembre de 2026. Precios
            orientativos.
          </p>
        </section>

        {/* 4. Ideas */}
        <section className={card} aria-labelledby="h-ideas">
          {step(
            "4",
            "Ideas para simplificar",
            "Sí o No en las que quieras",
            "h-ideas",
          )}
          <ul className="divide-y divide-gray-100">
            {ITEM_OPTIONS.map((o) => {
              const v = ballot.items[o.id];
              const t = results?.items[o.id] ?? { si: 0, no: 0 };
              const pill = (on: boolean, tone: string) =>
                `rounded-full border px-2 py-0.5 text-xs font-semibold disabled:opacity-50 ${
                  on
                    ? tone
                    : "border-gray-200 text-gray-700 hover:border-betis-verde"
                }`;
              return (
                <li key={o.id} className="flex items-center gap-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-scotland-navy">
                      {o.title}
                    </p>
                    <p className="text-xs text-gray-500">{o.text}</p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      aria-pressed={v === 1}
                      aria-label={`Sí: ${o.title}`}
                      disabled={!canVote}
                      onClick={() => voteItem(o.id, 1)}
                      className={pill(
                        v === 1,
                        "border-betis-verde bg-betis-verde text-white",
                      )}
                    >
                      Sí {t.si}
                    </button>
                    <button
                      type="button"
                      aria-pressed={v === -1}
                      aria-label={`No: ${o.title}`}
                      disabled={!canVote}
                      onClick={() => voteItem(o.id, -1)}
                      className={pill(
                        v === -1,
                        "border-red-700 bg-red-700 text-white",
                      )}
                    >
                      No {t.no}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Comentarios */}
        <section className={card} aria-labelledby="h-comentarios">
          {step(
            "+",
            "Comentarios",
            "Opcional · los lee cualquiera con el enlace",
            "h-comentarios",
          )}
          <form onSubmit={sendComment} className="grid gap-2">
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="votacion-sobre" className="sr-only">
                Sobre
              </label>
              <select
                id="votacion-sobre"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm sm:w-56"
              >
                {COMMENT_TARGETS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              <label htmlFor="votacion-texto" className="sr-only">
                Comentario
              </label>
              <textarea
                id="votacion-texto"
                value={text}
                maxLength={1000}
                rows={1}
                placeholder="Otra idea, otro dominio, lo que quieras…"
                onChange={(e) => setText(e.target.value)}
                className="min-h-[2.25rem] flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:border-betis-verde focus:outline-none"
              />
              <button
                type="submit"
                disabled={!canVote || !text.trim() || sendingComment}
                className="rounded-lg bg-betis-verde px-4 py-1.5 text-sm font-semibold text-white hover:bg-betis-verde-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sendingComment ? "Enviando…" : "Publicar"}
              </button>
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
            <p className="text-[11px] text-gray-400">
              {name.trim()
                ? `Se publicará como «${name.trim()}».`
                : "Sin nombre se publicará como «Anónimo»."}
            </p>
          </form>

          <div className="mt-3 space-y-2">
            {results && results.comments.length === 0 && (
              <p className="text-xs italic text-gray-500">
                Nadie ha comentado todavía.
              </p>
            )}
            {results?.comments.map((c) => (
              <article
                key={c.id}
                className="rounded-lg bg-gray-50 px-3 py-2 text-sm"
              >
                <p className="flex flex-wrap items-baseline gap-x-2 text-[11px] text-gray-500">
                  <b className="text-xs text-scotland-navy">
                    {c.name || "Anónimo"}
                  </b>
                  <span>{targetLabel(c.target)}</span>
                  <span>{dateFmt.format(new Date(c.at))}</span>
                </p>
                <p className="mt-0.5 whitespace-pre-wrap break-words text-gray-800">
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
