/** What the browser needs to show «Tal día como hoy», without the entries. */

import type { Locale } from "@/lib/i18n/locale";

export interface Efemeride {
  /** Año del evento */
  year: number;
  /** Título corto del evento */
  title: string;
  /** Descripción chanante del evento */
  description: string;
  /** Categoría temática */
  category:
    | "titulo"
    | "gol"
    | "fichaje"
    | "fundacion"
    | "anecdota"
    | "europa"
    | "cumple"
    | "escocia"
    | "curiosidad";
}

/** "MM-DD" of a date in its own time zone. */
export function dayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}

/**
 * Emoji para cada categoría de efeméride
 */
export function getCategoryEmoji(category: Efemeride["category"]): string {
  const emojis: Record<Efemeride["category"], string> = {
    titulo: "🏆",
    gol: "⚽",
    fichaje: "✍️",
    fundacion: "🏛️",
    anecdota: "📖",
    europa: "🌍",
    cumple: "🎂",
    escocia: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    curiosidad: "🤪",
  };
  return emojis[category];
}

/**
 * Etiqueta para cada categoría
 */
export function getCategoryLabel(
  category: Efemeride["category"],
  locale: Locale = "es",
): string {
  if (locale === "en") {
    const english: Record<Efemeride["category"], string> = {
      titulo: "Trophy",
      gol: "Great goal",
      fichaje: "Signing",
      fundacion: "Foundation",
      anecdota: "Pure Betis",
      europa: "Europe",
      cumple: "Birthday",
      escocia: "Scotland",
      curiosidad: "Random",
    };
    return english[category];
  }
  const labels: Record<Efemeride["category"], string> = {
    titulo: "Título",
    gol: "Golazo",
    fichaje: "Fichaje",
    fundacion: "Fundación",
    anecdota: "Bético",
    europa: "Europa",
    cumple: "Cumpleaños",
    escocia: "Escocia",
    curiosidad: "Cosas que pasan",
  };
  return labels[category];
}
