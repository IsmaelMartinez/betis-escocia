/**
 * Page title on the Tartán bético frame: the tartan band carries the
 * identity, the title sits on a white card so text never covers the pattern.
 */
import type { ReactNode } from "react";

export default function PageHeader({
  eyebrow,
  title,
  lede,
  aside,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  /** Optional second white card beside the title, e.g. a key figure. */
  aside?: ReactNode;
}) {
  return (
    <section className="bg-tartan">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 sm:flex-row sm:items-stretch sm:px-6 sm:py-10">
        <div className="max-w-2xl flex-1 rounded-lg bg-white px-5 py-5 shadow-xl sm:px-7 sm:py-6">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-tartan-purple">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-1 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
            {title}
          </h1>
          {lede && <p className="mt-2 text-tartan-muted sm:text-lg">{lede}</p>}
        </div>
        {aside && (
          <div className="flex items-center justify-center rounded-lg bg-white px-5 py-5 shadow-xl sm:min-w-[12rem] sm:px-7 sm:py-6">
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
