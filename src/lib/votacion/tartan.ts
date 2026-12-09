/**
 * The "Tartán bético" palette and tartan pattern, shared by its phone sketch,
 * its full-page preview and the voting page theme.
 */
export const TARTAN = {
  blue: "#0065bd", // saltire blue
  green: "#00954c", // vivid Betis green
  purple: "#6b2c91", // thistle
  navy: "#0e1b3d", // ink
  gold: "#f2c230", // small highlights only
  page: "#f2f5fb",
};

/** A bold Betis tartan: saltire blue ground, green and thistle setts. */
export const TARTAN_BG = `repeating-linear-gradient(90deg, rgba(0,149,76,.85) 0 18px, transparent 18px 34px, rgba(107,44,145,.8) 34px 40px, transparent 40px 56px, rgba(255,255,255,.75) 56px 58px, transparent 58px 76px),
repeating-linear-gradient(0deg, rgba(0,149,76,.6) 0 18px, transparent 18px 34px, rgba(107,44,145,.55) 34px 40px, transparent 40px 56px, rgba(255,255,255,.55) 56px 58px, transparent 58px 76px),
#0065bd`;

/** Saltire: white diagonal cross on blue. */
export const SALTIRE_BG = `linear-gradient(33deg, transparent 45%, rgba(255,255,255,.9) 45% 55%, transparent 55%),
linear-gradient(-33deg, transparent 45%, rgba(255,255,255,.9) 45% 55%, transparent 55%), #0065bd`;
