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
// Used when the browser blocks localStorage, so the button still works.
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
  offUntilInMemory = on ? 0 : Date.now() + OFF_FOR_MS;
  try {
    if (on) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, String(offUntilInMemory));
  } catch {
    // Remembered for this page only.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeToEffects(onChange: () => void): () => void {
  const motion = window.matchMedia?.(REDUCED_MOTION);
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  motion?.addEventListener("change", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
    motion?.removeEventListener("change", onChange);
  };
}
