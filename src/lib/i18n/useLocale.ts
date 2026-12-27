"use client";

import { usePathname } from "next/navigation";
import { localeFromPath, type Locale } from "./locale";

/** The language of the page being shown, read from its address. */
export function useLocale(): Locale {
  return localeFromPath(usePathname());
}
