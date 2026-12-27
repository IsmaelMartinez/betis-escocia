/**
 * Calls back once a minute and when a hidden tab comes back, so a page left
 * open notices when a date or a deadline passes.
 */
export function subscribeToClock(onTick: () => void): () => void {
  const timer = setInterval(onTick, 60_000);
  document.addEventListener("visibilitychange", onTick);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onTick);
  };
}
