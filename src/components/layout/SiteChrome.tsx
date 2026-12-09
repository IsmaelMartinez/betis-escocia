"use client";

import { usePathname } from "next/navigation";

/**
 * True for pages that draw their own header and footer: the voting page,
 * which re-themes itself to whichever redesign a visitor tries, and the
 * full-page previews of each redesign.
 */
export function isStandalone(pathname: string | null): boolean {
  return (
    pathname === "/votacion" || (pathname?.startsWith("/votacion/") ?? false)
  );
}

/** Renders the site header or footer except on standalone pages. */
export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  if (isStandalone(usePathname())) return null;
  return <>{children}</>;
}
