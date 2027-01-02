"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  dayKey,
  getCategoryEmoji,
  getCategoryLabel,
  type Efemeride,
} from "@/lib/efemerides";
import type { Locale } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: {
    region: "Tal día como hoy en la historia del Betis y de Escocia",
    title: "Tal día como hoy",
  },
  en: {
    region: "On this day in the history of Betis and Scotland",
    title: "On this day",
  },
};

const subscribeToNothing = () => () => {};

function formatDay(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "long",
  }).format(date);
}

function EfemerideCard({ efemeride }: { efemeride: Efemeride }) {
  const locale = useLocale();
  const emoji = getCategoryEmoji(efemeride.category);
  const label = getCategoryLabel(efemeride.category, locale);

  return (
    <div className="relative">
      {/* Category badge */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-betis-verde/10 border border-betis-verde/20 text-sm font-heading font-semibold text-betis-verde-dark"
          role="note"
        >
          <span aria-hidden="true">{emoji}</span>
          {label}
        </span>
        {efemeride.year > 0 && (
          <span className="text-sm font-heading font-bold text-tartan-purple">
            {efemeride.year}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-display text-xl sm:text-2xl font-black text-scotland-navy mb-3 uppercase tracking-tight leading-tight">
        {efemeride.title}
      </h3>

      {/* Description - the chanante part */}
      <p className="font-body text-base text-gray-700 leading-relaxed">
        {efemeride.description}
      </p>
    </div>
  );
}

export default function BetisEfemerides() {
  const locale = useLocale();
  const t = TEXT[locale];
  // The page is prerendered, so "today" must come from the visitor's browser.
  // The server snapshot is empty, which shows the placeholder until hydration.
  const todayKey = useSyncExternalStore(
    subscribeToNothing,
    () => new Date().toDateString(),
    () => "",
  );
  const today = useMemo(
    () => (todayKey ? new Date(todayKey) : null),
    [todayKey],
  );
  const url = today ? `/api/efemerides/${locale}/${dayKey(today)}` : "";
  // Kept with its address, so another day or language never shows stale text
  const [loaded, setLoaded] = useState<{
    url: string;
    efemerides: Efemeride[];
  }>();

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : []))
      .catch(() => [])
      .then((efemerides: Efemeride[]) => {
        if (!controller.signal.aborted) setLoaded({ url, efemerides });
      });
    return () => controller.abort();
  }, [url]);

  const efemerides = loaded?.url === url ? loaded?.efemerides : undefined;

  if (!today || !efemerides) {
    return <div className="h-48 animate-pulse rounded-lg bg-white shadow-sm" />;
  }

  if (efemerides.length === 0) {
    return null;
  }

  return (
    <div
      className="relative bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
      role="region"
      aria-label={t.region}
    >
      {/* Header bar */}
      <div className="bg-tartan-green px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold uppercase text-white">
              {t.title}
            </h2>
            <p className="text-sm text-white/90">{formatDay(today, locale)}</p>
          </div>
          <div className="text-3xl sm:text-4xl" aria-hidden="true">
            📜
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative px-6 py-5">
        <div className="space-y-6">
          {efemerides.map((efemeride) => (
            <EfemerideCard
              key={`${efemeride.year}-${efemeride.title}`}
              efemeride={efemeride}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
