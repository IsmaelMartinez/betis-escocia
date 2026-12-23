"use client";

import { ApiErrorBoundary } from "@/components/ErrorBoundary";
import BetisPositionWidget from "@/components/widgets/BetisPositionWidget";
import AllMatches from "@/components/match/AllMatches";
import SidebarCard from "@/components/SidebarCard";
import PageHeader from "@/components/layout/PageHeader";

export default function MatchesPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Todos los vemos en el Polwarth Tavern"
        title="Partidos"
      />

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
