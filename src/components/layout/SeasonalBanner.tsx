"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import FestiveEffects from "@/components/layout/FestiveEffects";
import {
  getEffectsState,
  setEffects,
  subscribeToEffects,
} from "@/lib/festiveEffects";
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

// Recheck the date once a minute and when a hidden tab comes back, so a
// page left open overnight still switches greetings (and off) on time.
function subscribeToDate(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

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
  const pathname = usePathname() ?? "/";
  const lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
  const season = useSyncExternalStore(
    subscribeToDate,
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
