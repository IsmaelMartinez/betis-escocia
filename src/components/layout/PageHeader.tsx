/**
 * Page title on the Tartán bético frame: the tartan band carries the
 * identity, the title sits on a white card so text never covers the pattern.
 */
export default function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="bg-tartan">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10">
        <div className="max-w-2xl rounded-lg bg-white px-5 py-5 shadow-xl sm:px-7 sm:py-6">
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
      </div>
    </section>
  );
}
