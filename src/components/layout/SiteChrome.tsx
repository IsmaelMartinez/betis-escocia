"use client";

import { usePathname } from "next/navigation";

/** Path prefix of pages that draw their own header and footer. */
export const STANDALONE_PREFIX = "/votacion/estilos/";

/**
 * Renders the site header or footer except on the redesign previews, which
 * show a whole proposed page and would otherwise get two headers.
 */
export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith(STANDALONE_PREFIX)) return null;
  return <>{children}</>;
}
