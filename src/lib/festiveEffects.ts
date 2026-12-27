import { subscribeToClock } from "@/lib/clock";

/**
 * Whether the festive effects (snow, plus fireworks on Hogmanay) run for
 * this visitor. Switching them off is remembered in this browser for two
 * days. Visitors whose device asks for reduced motion never see them.
 */
const STORAGE_KEY = "efectos-fiestas-off-hasta";
export const OFF_FOR_MS = 2 * 24 * 60 * 60 * 1000;

export type EffectsState = "on" | "off" | "unavailable";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
// Used only when the browser blocks localStorage, so the button still works.
// Otherwise storage is the single source, and all open tabs agree.
let offUntilInMemory = 0;

function offUntil(): number {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || offUntilInMemory;
  } catch {
    return offUntilInMemory;
  }
}

export function getEffectsState(): EffectsState {
  if (window.matchMedia?.(REDUCED_MOTION).matches) return "unavailable";
  return Date.now() < offUntil() ? "off" : "on";
}

export function setEffects(on: boolean): void {
  const until = on ? 0 : Date.now() + OFF_FOR_MS;
  try {
    if (on) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, String(until));
    offUntilInMemory = 0;
  } catch {
    // Remembered for this page only.
    offUntilInMemory = until;
  }
  listeners.forEach((listener) => listener());
}

export function subscribeToEffects(onChange: () => void): () => void {
  const motion = window.matchMedia?.(REDUCED_MOTION);
  const stopClock = subscribeToClock(onChange); // the two days running out
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  motion?.addEventListener("change", onChange);
  return () => {
    stopClock();
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
    motion?.removeEventListener("change", onChange);
  };
}
