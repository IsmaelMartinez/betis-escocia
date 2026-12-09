import Link from "next/link";
import t from "@/components/votacion/theme.module.css";
import {
  COMMENT_TARGETS,
  DOMAIN_OPTIONS,
  ITEM_OPTIONS,
  STYLE_OPTIONS,
} from "@/lib/votacion/options";
import type { Results } from "@/lib/votacion/store";

// Sí/No pair validated for colour-blind separation (deutan ΔE 9.0); the
// counts are also printed, so colour is never the only cue.
const SI = "#048d47";
const NO = "#9a3412";

export type ResultsState = "ok" | "unconfigured" | "error";

type Props = {
  results: Results;
  state: ResultsState;
  closed: boolean;
  round: string;
  updatedAt: Date;
};

const timeFmt = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/London",
});

function pct(n: number, total: number) {
  return total ? Math.round((n / total) * 100) : 0;
}

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

type Row = { id: string; label: string; count: number };

/** Ranked rows with the leader, or null leader on a tie or no votes. */
function rank(rows: Row[]) {
  const sorted = [...rows].sort((a, b) => b.count - a.count);
  const total = rows.reduce((s, r) => s + r.count, 0);
  const top = sorted[0];
  const tied = sorted.filter((r) => r.count === top?.count).length > 1;
  const leader = top && top.count > 0 && !tied ? top : null;
  return { sorted, total, leader, tied: top?.count > 0 && tied };
}

function Ranking({
  title,
  rows,
  mono,
}: {
  title: string;
  rows: Row[];
  mono?: boolean;
}) {
  const { sorted, total, leader } = rank(rows);
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <section className={`${t.card} p-4 sm:p-5`} aria-label={title}>
      <h2 className={`${t.h} text-xl`}>{title}</h2>
      <p className={`${t.muted} mt-0.5 text-xs`}>
        {total === 0
          ? "Todavía no hay votos."
          : `${plural(total, "voto", "votos")} en total`}
      </p>
      <ol className="mt-3 space-y-2.5">
        {sorted.map((r) => {
          const p = pct(r.count, total);
          const isLeader = leader?.id === r.id;
          return (
            <li key={r.id}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span
                  className={`min-w-0 break-words ${mono ? "font-mono" : ""} ${
                    isLeader ? "font-bold" : ""
                  }`}
                >
                  {r.label}
                  {isLeader && (
                    <span
                      className={`${t.badge} ml-2 rounded-full px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase`}
                    >
                      Va ganando
                    </span>
                  )}
                </span>
                <span className="shrink-0 tabular-nums">
                  <b>{r.count}</b>
                  <span className={`${t.muted} ml-1 text-xs`}>{p}%</span>
                </span>
              </div>
              <div
                className="mt-1 h-2.5 w-full rounded-full bg-gray-100"
                title={`${r.label}: ${plural(r.count, "voto", "votos")} (${p}%)`}
              >
                {r.count > 0 && (
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(r.count / max) * 100}%`,
                      background: isLeader ? "#036b38" : SI,
                      opacity: isLeader ? 1 : 0.75,
                    }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function verdict(si: number, no: number) {
  if (si + no === 0) return "Sin votos";
  if (si === no) return "Empate";
  return si > no ? "A favor" : "En contra";
}

export default function ResultsView({
  results,
  state,
  closed,
  round,
  updatedAt,
}: Props) {
  const styleRows = STYLE_OPTIONS.map((o) => ({
    id: o.id,
    label: o.name,
    count: results.styles[o.id] ?? 0,
  }));
  const domainRows = DOMAIN_OPTIONS.map((o) => ({
    id: o.id,
    label: o.id,
    count: results.domains[o.id] ?? 0,
  }));
  const styleRank = rank(styleRows);
  const domainRank = rank(domainRows);
  const ideas = ITEM_OPTIONS.map((o) => {
    const v = results.items[o.id] ?? { si: 0, no: 0 };
    return { ...o, ...v, total: v.si + v.no };
  }).sort((a, b) => b.si - b.no - (a.si - a.no) || b.total - a.total);
  const anonymous = Math.max(0, results.voters - results.names.length);
  const targetLabel = (id: string) =>
    COMMENT_TARGETS.find((c) => c.id === id)?.label ?? "General";

  const headline = (
    label: string,
    r: ReturnType<typeof rank>,
    mono?: boolean,
  ) => (
    <div className={`${t.card} p-4`}>
      <p className={`${t.muted} text-xs font-semibold uppercase tracking-wide`}>
        {label}
      </p>
      <p
        className={`mt-1 text-lg font-bold leading-tight ${mono ? "font-mono" : ""}`}
      >
        {r.leader ? r.leader.label : r.tied ? "Empate" : "Todavía sin votos"}
      </p>
      {r.leader && (
        <p className={`${t.muted} text-xs`}>
          {plural(r.leader.count, "voto", "votos")} ·{" "}
          {pct(r.leader.count, r.total)}%
        </p>
      )}
    </div>
  );

  return (
    <div className={`${t.root} min-h-screen`} data-vtheme="base">
      <section className={`${t.header} pb-8 pt-7`}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p
            className={`${t.eyebrow} font-display text-xs uppercase tracking-[0.14em]`}
          >
            Peña Bética Escocesa · Votación · Ronda {round}
          </p>
          <h1
            className={`${t.h} mt-1 text-3xl leading-none tracking-tight sm:text-4xl`}
          >
            Resultados
          </h1>
          <p className={`${t.lede} mt-2 text-sm`}>
            {plural(results.voters, "persona ha", "personas han")} votado ·
            actualizado {timeFmt.format(updatedAt)} (hora de Escocia)
            {closed && " · votación cerrada"}
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
            <Link
              href="/votacion/resultados"
              className="rounded-md border border-white/40 px-3 py-1.5 hover:bg-white/10"
            >
              Actualizar
            </Link>
            <Link
              href="/votacion"
              className="rounded-md bg-white px-3 py-1.5 text-scotland-navy hover:bg-betis-verde-light"
            >
              Ir a votar
            </Link>
          </div>
        </div>
        <div className={t.stripe} aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6">
        {state !== "ok" && (
          <p className={`${t.notice} px-3 py-2 text-sm`} role="status">
            {state === "unconfigured"
              ? "La votación todavía no está activa, así que no hay resultados."
              : "No se pueden cargar los resultados ahora mismo. Pulsa «Actualizar» en un rato."}
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-3">
          <div className={`${t.card} p-4`}>
            <p
              className={`${t.muted} text-xs font-semibold uppercase tracking-wide`}
            >
              Participación
            </p>
            <p className="mt-1 text-3xl font-bold tabular-nums">
              {results.voters}
            </p>
            <p className={`${t.muted} text-xs`}>
              {results.voters === 1 ? "persona" : "personas"} ·{" "}
              {plural(results.comments.length, "comentario", "comentarios")}
            </p>
          </div>
          {headline("Diseño que va ganando", styleRank)}
          {headline("Dirección web que va ganando", domainRank, true)}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Ranking title="Diseño" rows={styleRows} />
          <Ranking title="Dirección web" rows={domainRows} mono />
        </div>

        <section className={`${t.card} p-4 sm:p-5`} aria-label="Ideas">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className={`${t.h} text-xl`}>Ideas para simplificar</h2>
            <p className="flex items-center gap-3 text-xs" aria-hidden="true">
              <span className="flex items-center gap-1">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ background: SI }}
                />
                Sí
              </span>
              <span className="flex items-center gap-1">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ background: NO }}
                />
                No
              </span>
            </p>
          </div>
          <p className={`${t.muted} mt-0.5 text-xs`}>
            Ordenadas de más a menos apoyo.
          </p>
          <ul className="mt-3 space-y-3">
            {ideas.map((i) => {
              const v = verdict(i.si, i.no);
              return (
                <li key={i.id}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="min-w-0 font-semibold">{i.title}</span>
                    <span className="shrink-0 text-xs tabular-nums">
                      <b>Sí {i.si}</b>
                      <span className={t.muted}> · </span>
                      <b>No {i.no}</b>
                      <span className={`${t.muted} ml-2`}>{v}</span>
                    </span>
                  </div>
                  <div
                    className="mt-1 flex h-2.5 w-full gap-[2px] overflow-hidden rounded-full bg-gray-100"
                    title={`${i.title}: ${i.si} a favor, ${i.no} en contra`}
                  >
                    {i.si > 0 && (
                      <div
                        className="h-full"
                        style={{
                          width: `${(i.si / i.total) * 100}%`,
                          background: SI,
                        }}
                      />
                    )}
                    {i.no > 0 && (
                      <div
                        className="h-full"
                        style={{
                          width: `${(i.no / i.total) * 100}%`,
                          background: NO,
                        }}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <section className={`${t.card} p-4 sm:p-5`} aria-label="Comentarios">
            <h2 className={`${t.h} text-xl`}>Comentarios</h2>
            <div className="mt-3 space-y-2">
              {results.comments.length === 0 && (
                <p className={`${t.muted} text-xs italic`}>
                  Nadie ha comentado todavía.
                </p>
              )}
              {results.comments.map((c) => (
                <article
                  key={c.id}
                  className={`${t.rowOn} rounded-lg px-3 py-2 text-sm`}
                >
                  <p
                    className={`${t.muted} flex flex-wrap items-baseline gap-x-2 text-[11px]`}
                  >
                    <b className="text-xs">{c.name || "Anónimo"}</b>
                    <span>{targetLabel(c.target)}</span>
                    <span>{timeFmt.format(new Date(c.at))}</span>
                  </p>
                  <p className="mt-0.5 whitespace-pre-wrap break-words">
                    {c.text}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            className={`${t.card} p-4 sm:p-5`}
            aria-label="Quién ha votado"
          >
            <h2 className={`${t.h} text-xl`}>Quién ha votado</h2>
            {results.voters === 0 ? (
              <p className={`${t.muted} mt-2 text-xs italic`}>Nadie todavía.</p>
            ) : (
              <>
                {results.names.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {results.names.map((n) => (
                      <li
                        key={n}
                        className={`${t.rowOn} rounded-full px-2 py-0.5 text-xs`}
                      >
                        {n}
                      </li>
                    ))}
                  </ul>
                )}
                {anonymous > 0 && (
                  <p className={`${t.muted} mt-2 text-xs`}>
                    {results.names.length > 0 ? "Y " : ""}
                    {plural(anonymous, "persona", "personas")} sin nombre.
                  </p>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
