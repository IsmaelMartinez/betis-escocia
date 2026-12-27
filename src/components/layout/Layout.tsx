"use client";

import { useEffect } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import SeasonalBanner from "@/components/layout/SeasonalBanner";
import { useLocale } from "@/lib/i18n/useLocale";

interface LayoutProps {
  readonly children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const locale = useLocale();

  // The root layout is shared, so its <html lang="es"> is also served for the
  // English pages. The lang below is right from the first byte; this brings
  // <html> into line, including after switching language.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div
      lang={locale}
      className="min-h-screen bg-tartan-page text-tartan-navy flex flex-col"
    >
      <Header />
      <SeasonalBanner />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
