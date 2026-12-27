"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { getSeason, getSeasonalGreeting } from "@/lib/seasonal";

// Recheck the date once a minute and when a hidden tab comes back, so a
// page left open overnight still switches greetings (and off) on time.
function subscribe(onChange: () => void) {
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
 */
export default function SeasonalBanner() {
  const pathname = usePathname() ?? "/";
  const lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
  const season = useSyncExternalStore(
    subscribe,
    () => getSeason(new Date()),
    () => null,
  );

  const greeting = season ? getSeasonalGreeting(new Date(), lang) : null;
  if (!greeting) return null;
  return (
    <p
      role="note"
      lang={lang}
      className="border-b border-tartan-blue/10 bg-white px-4 py-2 text-center text-sm font-semibold text-tartan-green"
    >
      <span aria-hidden="true" className="mr-1.5">
        {greeting.icon}
      </span>
      {greeting.text}
    </p>
  );
}
