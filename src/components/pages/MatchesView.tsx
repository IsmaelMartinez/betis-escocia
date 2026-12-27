import { ApiErrorBoundary } from "@/components/ErrorBoundary";
import BetisPositionWidget from "@/components/widgets/BetisPositionWidget";
import AllMatches from "@/components/match/AllMatches";
import SidebarCard from "@/components/SidebarCard";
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
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            <div className="lg:col-span-3">
              <ApiErrorBoundary>
                <AllMatches />
              </ApiErrorBoundary>
            </div>
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <SidebarCard>
                  <BetisPositionWidget />
                </SidebarCard>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
