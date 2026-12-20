"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import StyleMockup from "@/components/votacion/StyleMockup";
import t from "@/components/votacion/theme.module.css";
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

// localStorage has no change event for this tab, and the visitor's own edits
// are kept in state, so there is nothing to subscribe to.
const subscribeToNothing = () => () => {};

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
  // The remembered name lives in localStorage, which only the browser has:
  // read it as an external store (empty on the server and during hydration)
  // until the visitor types their own.
  const storedName = useSyncExternalStore(
    subscribeToNothing,
    readStoredName,
    () => "",
  );
  const [typedName, setTypedName] = useState<string | null>(null);
  const name = typedName ?? storedName;
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [target, setTarget] = useState("general");
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");
  const [sendingComment, setSendingComment] = useState(false);
  // A design the visitor is trying on this page without voting for it.
  const [tryStyle, setTryStyle] = useState<string | null>(null);

  const pending = useRef<Ballot | null>(null);
  // What the toast says once the queued change is saved.
  const pendingNotice = useRef("Voto guardado");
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

  // Leaving the page (for example to see the results) must not drop a vote
  // still waiting for its 400 ms debounce: send it right away. keepalive lets
  // the request finish even if the page itself goes away.
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      const queued = pending.current;
      if (!queued) return;
      pending.current = null;
      void fetch("/api/votacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "ballot", ballot: queued }),
        keepalive: true,
      }).catch(() => {});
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

  // Sends the queued ballot, then whatever was queued while it was in flight,
  // until nothing is left.
  const flush = useCallback(async () => {
    if (inFlight.current || !pending.current) return;
    inFlight.current = true;
    setSaving(true);
    while (pending.current) {
      const toSend = pending.current;
      pending.current = null;
      const reply = await post({ type: "ballot", ballot: toSend });
      if (reply) {
        acked.current = toSend;
        applyReply(reply, true);
        if (!pending.current) setNotice(pendingNotice.current);
      } else if (!pending.current) {
        // Nothing newer is queued: show what is actually saved.
        setBallot(acked.current);
      }
    }
    inFlight.current = false;
    setSaving(false);
  }, [post, applyReply]);

  const changeBallot = (next: Ballot, message = "Voto guardado") => {
    pendingNotice.current = message;
    setBallot(next);
    pending.current = { ...next, name: name.trim() };
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), 400);
  };

  const canVote = status === "ready" && !closed;

  // Every choice can be undone: tapping it again (or "Quitar") removes it.
  const pickStyle = (id: string) =>
    ballot.style === id
      ? changeBallot({ ...ballot, style: null }, "Voto quitado")
      : changeBallot({ ...ballot, style: id });
  const pickDomain = (id: string) =>
    ballot.domain === id
      ? changeBallot({ ...ballot, domain: null }, "Voto quitado")
      : changeBallot({ ...ballot, domain: id });
  const voteItem = (id: string, value: 1 | -1) => {
    const items = { ...ballot.items };
    const removing = items[id] === value;
    if (removing) delete items[id];
    else items[id] = value;
    changeBallot({ ...ballot, items }, removing ? "Voto quitado" : undefined);
  };
  const hasVotes =
    ballot.style !== null ||
    ballot.domain !== null ||
    Object.keys(ballot.items).length > 0;
  const clearMyVotes = () =>
    changeBallot(
      { ...ballot, style: null, domain: null, items: {} },
      "Tus votos se han borrado",
    );

  const saveName = (value: string) => {
    setTypedName(value);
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

  // The page wears the design the visitor is trying, else the one they voted
  // for, else the current site's look ("base").
  const themeId =
    tryStyle === "base" ? "base" : (tryStyle ?? ballot.style ?? "base");
  const themeName = STYLE_OPTIONS.find((o) => o.id === themeId)?.name;

  const step = (n: string, title: string, hint?: string, id?: string) => (
    <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span
        className={`${t.badge} flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold`}
      >
        {n}
      </span>
      <h2 id={id} className={`${t.h} text-xl`}>
        {title}
      </h2>
      {hint && <p className={`${t.muted} text-xs`}>{hint}</p>}
    </div>
  );

  const card = `${t.card} p-4 sm:p-5`;
  const leadChip = (
    <span
      className={`${t.badge} rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase not-italic`}
    >
      Va ganando
    </span>
  );
  const smallPick = `${t.btn} px-2.5 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50`;

  return (
    <div className={`${t.root} min-h-screen`} data-vtheme={themeId}>
      <section className={`${t.header} pb-8 pt-7`}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p
            className={`${t.eyebrow} font-display text-xs uppercase tracking-[0.14em]`}
          >
            Peña Bética Escocesa · Votación
          </p>
          <h1
            className={`${t.h} mt-1 text-3xl leading-none tracking-tight sm:text-4xl`}
          >
            ¿Cómo queremos la nueva web?
          </h1>
          <p className={`${t.lede} mt-2 text-sm`}>
            Dos minutos y sin cuentas. Puedes cambiar tu voto cuando quieras.{" "}
            <Link
              href="/votacion/resultados"
              className="font-semibold underline underline-offset-2"
            >
              Ver resultados →
            </Link>
          </p>
        </div>
        <div className={t.stripe} aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6">
        {!(status === "ready" && !closed) && (
          <p className={`${t.notice} px-3 py-2 text-sm`} role="status">
            {statusText}
          </p>
        )}

        {themeId !== "base" && (
          <div
            className={`${t.notice} flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2 text-sm`}
          >
            <span>
              Estás viendo esta página con el estilo <b>{themeName}</b>
              {ballot.style === themeId ? " (tu voto)." : "."}
            </span>
            <button
              type="button"
              onClick={() => setTryStyle("base")}
              className={`${t.accentText} text-xs font-semibold underline underline-offset-2`}
            >
              Ver la página original
            </button>
          </div>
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
              className={`${t.input} w-full px-3 py-2 text-sm sm:max-w-xs`}
            />
            {results && (
              <p className={`${t.muted} text-xs`}>
                {results.voters === 0
                  ? "Nadie ha votado todavía. Empieza tú."
                  : `${plural(results.voters, "persona ha", "personas han")} votado.`}
              </p>
            )}
            {canVote && hasVotes && (
              <button
                type="button"
                onClick={clearMyVotes}
                className={`${t.accentText} text-xs font-semibold underline underline-offset-2 sm:ml-auto`}
              >
                Borrar mis votos
              </button>
            )}
          </div>
        </section>

        {/* 2. Estilo */}
        <section className={card} aria-labelledby="h-estilo">
          {step(
            "2",
            "Elige el diseño",
            "Toca un boceto y esta página se viste con ese estilo",
            "h-estilo",
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {STYLE_OPTIONS.map((o) => {
              const mine = ballot.style === o.id;
              const count = results?.styles[o.id] ?? 0;
              return (
                <article
                  key={o.id}
                  className={`${t.tile} ${mine ? t.selected : ""} flex min-w-0 flex-col p-2`}
                >
                  <button
                    type="button"
                    onClick={() => setTryStyle(o.id)}
                    aria-pressed={themeId === o.id}
                    className={`${t.sketch} flex justify-center overflow-hidden py-2 transition-opacity hover:opacity-90`}
                  >
                    {/* The button is named by this hidden text rather than an
                        aria-label, because the sketch's tiny text would
                        otherwise count as a visible label that the name does
                        not match. The sketch itself is decorative. */}
                    <span className="sr-only">
                      Probar el estilo {o.name} en esta página
                    </span>
                    <div className="[zoom:0.62]" aria-hidden="true">
                      <div className="w-[210px]">
                        <StyleMockup id={o.id} />
                      </div>
                    </div>
                  </button>
                  <h3
                    className={`${t.h} mt-2 flex flex-wrap items-center gap-1 text-sm leading-tight`}
                  >
                    {o.name}
                    {styleLeader === o.id && leadChip}
                  </h3>
                  <p className={`${t.muted} mt-0.5 text-xs leading-snug`}>
                    {o.short}
                  </p>
                  <Link
                    href={`/votacion/estilos/${o.id}`}
                    aria-label={`Ver completa la portada ${o.name}`}
                    className={`${t.accentText} mt-1 text-xs font-semibold underline underline-offset-2`}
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
                      onClick={() => {
                        setTryStyle(null);
                        pickStyle(o.id);
                      }}
                      className={smallPick}
                    >
                      {mine ? "✓ Tu voto" : "Votar"}
                    </button>
                    {mine && canVote ? (
                      <button
                        type="button"
                        onClick={() => pickStyle(o.id)}
                        aria-label={`Quitar mi voto: ${o.name}`}
                        className={`${t.accentText} text-xs font-semibold underline underline-offset-2`}
                      >
                        Quitar
                      </button>
                    ) : (
                      <span className={`${t.muted} text-xs tabular-nums`}>
                        {count} {count === 1 ? "voto" : "votos"}
                      </span>
                    )}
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
          <ul>
            {DOMAIN_OPTIONS.map((o) => {
              const mine = ballot.domain === o.id;
              const count = results?.domains[o.id] ?? 0;
              const dot = o.id.indexOf(".");
              return (
                <li
                  key={o.id}
                  className={`${mine ? t.rowOn : ""} -mx-2 flex items-center gap-3 rounded-md px-2 py-2`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-1.5 font-mono text-sm font-bold">
                      <span className="break-all">
                        {o.id.slice(0, dot)}
                        <span className={t.accentText}>{o.id.slice(dot)}</span>
                      </span>
                      {domainLeader === o.id && leadChip}
                    </p>
                    <p className={`${t.muted} text-xs`}>
                      {o.why} {o.price}.
                    </p>
                  </div>
                  <span className={`${t.muted} shrink-0 text-xs tabular-nums`}>
                    {count}
                  </span>
                  <button
                    type="button"
                    aria-pressed={mine}
                    aria-label={mine ? `Tu voto: ${o.id}` : `Votar ${o.id}`}
                    disabled={!canVote}
                    onClick={() => pickDomain(o.id)}
                    className={`shrink-0 ${smallPick}`}
                  >
                    {mine ? "✓ Tu voto" : "Votar"}
                  </button>
                  {mine && canVote && (
                    <button
                      type="button"
                      onClick={() => pickDomain(o.id)}
                      aria-label={`Quitar mi voto: ${o.id}`}
                      className={`${t.accentText} shrink-0 text-xs font-semibold underline underline-offset-2`}
                    >
                      Quitar
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <p className={`${t.muted} mt-2 text-[11px]`}>
            Todos estaban libres el 2 de diciembre de 2026. Precios
            orientativos.
          </p>
        </section>

        {/* 4. Ideas */}
        <section className={card} aria-labelledby="h-ideas">
          {step(
            "4",
            "Ideas para simplificar",
            "Sí o No en las que quieras · toca otra vez para quitarlo",
            "h-ideas",
          )}
          <ul>
            {ITEM_OPTIONS.map((o) => {
              const v = ballot.items[o.id];
              const n = results?.items[o.id] ?? { si: 0, no: 0 };
              const pill = `${t.pill} px-2 py-0.5 text-xs font-semibold disabled:opacity-50`;
              return (
                <li key={o.id} className="flex items-center gap-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{o.title}</p>
                    <p className={`${t.muted} text-xs`}>{o.text}</p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      aria-pressed={v === 1}
                      aria-label={`Sí: ${o.title}`}
                      aria-describedby={`idea-${o.id}-si`}
                      disabled={!canVote}
                      onClick={() => voteItem(o.id, 1)}
                      title={
                        v === 1 ? "Toca otra vez para quitarlo" : undefined
                      }
                      className={`${pill} ${t.yes}`}
                    >
                      Sí {n.si}
                      {v === 1 && <span aria-hidden="true"> ✕</span>}
                    </button>
                    <button
                      type="button"
                      aria-pressed={v === -1}
                      aria-label={`No: ${o.title}`}
                      aria-describedby={`idea-${o.id}-no`}
                      disabled={!canVote}
                      onClick={() => voteItem(o.id, -1)}
                      title={
                        v === -1 ? "Toca otra vez para quitarlo" : undefined
                      }
                      className={`${pill} ${t.no}`}
                    >
                      No {n.no}
                      {v === -1 && <span aria-hidden="true"> ✕</span>}
                    </button>
                    <span id={`idea-${o.id}-si`} className="sr-only">
                      {plural(n.si, "voto", "votos")} a favor
                    </span>
                    <span id={`idea-${o.id}-no`} className="sr-only">
                      {plural(n.no, "voto", "votos")} en contra
                    </span>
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
                className={`${t.input} px-2 py-1.5 text-sm sm:w-56`}
              >
                {COMMENT_TARGETS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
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
                className={`${t.input} min-h-[2.25rem] flex-1 px-3 py-1.5 text-sm`}
              />
              <button
                type="submit"
                disabled={!canVote || !text.trim() || sendingComment}
                className={`${t.btn} ${t.solid} px-4 py-1.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50`}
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
            <p className={`${t.muted} text-[11px]`}>
              {name.trim()
                ? `Se publicará como «${name.trim()}».`
                : "Sin nombre se publicará como «Anónimo»."}
            </p>
          </form>

          <div className="mt-3 space-y-2">
            {results && results.comments.length === 0 && (
              <p className={`${t.muted} text-xs italic`}>
                Nadie ha comentado todavía.
              </p>
            )}
            {results?.comments.map((c) => (
              <article
                key={c.id}
                className={`${t.rowOn} rounded-lg px-3 py-2 text-sm`}
              >
                <p
                  className={`${t.muted} flex flex-wrap items-baseline gap-x-2 text-[11px]`}
                >
                  <b className="text-xs">{c.name || "Anónimo"}</b>
                  <span>{targetLabel(c.target)}</span>
                  <span>{dateFmt.format(new Date(c.at))}</span>
                </p>
                <p className="mt-0.5 whitespace-pre-wrap break-words">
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
