import { ApiErrorBoundary } from "@/components/ErrorBoundary";
import AllMatches from "@/components/match/AllMatches";
import PageHeader from "@/components/layout/PageHeader";
import type { Locale } from "@/lib/i18n/locale";

const TEXT = {
  es: {
    eyebrow: "Todos los vemos en el Polwarth Tavern",
    title: "Partidos",
  },
  en: { eyebrow: "We watch them all at the Polwarth Tavern", title: "Matches" },
};

export default function MatchesView({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={t.eyebrow} title={t.title} />

      <section className="py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ApiErrorBoundary>
            <AllMatches />
          </ApiErrorBoundary>
        </div>
      </section>
    </div>
  );
}
