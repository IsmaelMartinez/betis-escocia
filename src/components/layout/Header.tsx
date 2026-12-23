"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import BetisLogo from "@/components/BetisLogo";
import { NAV_ITEMS } from "@/lib/constants/pena";

/** Tartán bético header: saltire blue bar, four sections, tartan strip. */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50">
      <nav className="bg-tartan-blue text-white" aria-label="Principal">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <BetisLogo
              width={40}
              height={40}
              className="rounded-full bg-white p-0.5"
              priority
            />
            <span className="leading-tight">
              <span className="block font-display text-base font-bold uppercase tracking-wide sm:text-lg">
                Peña Bética Escocesa
              </span>
              <span className="block text-xs text-white/80">
                No busques más que no hay
              </span>
            </span>
          </Link>

          <div className="ml-auto hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded px-3 py-1.5 font-display text-sm uppercase tracking-wider transition-colors ${
                  isActive(item.href) ? "bg-tartan-green" : "hover:bg-white/15"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/en"
              lang="en"
              className="ml-2 rounded border border-white/50 px-2 py-1 text-xs font-bold hover:bg-white/15"
            >
              EN
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="ml-auto rounded-lg p-2 hover:bg-white/15 md:hidden"
            aria-label="Abrir o cerrar el menú"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div id="mobile-nav" className="border-t border-white/20 md:hidden">
            <div className="space-y-1 px-4 py-3">
              {[...NAV_ITEMS, { name: "In English", href: "/en" }].map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block rounded px-3 py-2.5 font-display text-lg uppercase tracking-wide ${
                      isActive(item.href)
                        ? "bg-tartan-green"
                        : "hover:bg-white/15"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ),
              )}
            </div>
          </div>
        )}
      </nav>
      <div className="bg-tartan h-1.5" aria-hidden="true" />
    </header>
  );
}
