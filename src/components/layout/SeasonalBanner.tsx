"use client";

import { useSyncExternalStore } from "react";
import FestiveEffects from "@/components/layout/FestiveEffects";
import { subscribeToClock } from "@/lib/clock";
import {
  getEffectsState,
  setEffects,
  subscribeToEffects,
} from "@/lib/festiveEffects";
import { useLocale } from "@/lib/i18n/useLocale";
import { getSeason, getSeasonalGreeting } from "@/lib/seasonal";

const BUTTON_LABELS = {
  es: {
    snow: { on: "Quitar la nieve", off: "Que nieve" },
    fireworks: { on: "Quitar los efectos", off: "Poner los efectos" },
  },
  en: {
    snow: { on: "Stop the snow", off: "Let it snow" },
    fireworks: { on: "Stop the effects", off: "Show the effects" },
  },
};

/**
 * A slim festive strip under the header around Christmas, Hogmanay and
 * Reyes. The pages are built ahead of time, so the date is read in the
 * visitor's browser (the server snapshot is "no season"); outside those
 * dates it renders nothing.
 *
 * It also brings light snow over the page, with fireworks on Hogmanay, and
 * a button to switch them off (remembered for two days).
 */
export default function SeasonalBanner() {
  const lang = useLocale();
  const season = useSyncExternalStore(
    subscribeToClock,
    () => getSeason(new Date()),
    () => null,
  );
  const effects = useSyncExternalStore(
    subscribeToEffects,
    getEffectsState,
    () => "unavailable" as const,
  );

  const greeting = season ? getSeasonalGreeting(new Date(), lang) : null;
  if (!greeting) return null;
  const fireworks = season === "hogmanay";
  const labels = BUTTON_LABELS[lang][fireworks ? "fireworks" : "snow"];
  return (
    <>
      <div
        lang={lang}
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-b border-tartan-blue/10 bg-white px-4 py-2 text-center text-sm font-semibold text-tartan-green"
      >
        <p role="note">
          <span aria-hidden="true" className="mr-1.5">
            {greeting.icon}
          </span>
          {greeting.text}
        </p>
        {effects !== "unavailable" && (
          <button
            type="button"
            onClick={() => setEffects(effects === "off")}
            className="shrink-0 rounded border border-tartan-green px-2.5 py-1 text-xs hover:bg-tartan-page"
          >
            {labels[effects]}
          </button>
        )}
      </div>
      {effects === "on" && <FestiveEffects fireworks={fireworks} />}
    </>
  );
}
