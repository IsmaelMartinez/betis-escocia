"use client";

import Link from "next/link";
import { ROUTES } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: {
    title: "Página no encontrada",
    text: "Lo sentimos, la página que buscas no existe o ha sido movida.",
    home: "Volver al inicio",
  },
  en: {
    title: "Page not found",
    text: "Sorry, the page you are looking for does not exist or has moved.",
    home: "Back to the home page",
  },
};

export default function NotFound() {
  const locale = useLocale();
  const t = TEXT[locale];
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-black text-betis-verde mb-4">404</h1>
          <h2 className="text-2xl font-bold text-betis-negro mb-4">
            {t.title}
          </h2>
          <p className="text-gray-600 mb-8">{t.text}</p>
        </div>

        <div className="space-y-4">
          <Link
            href={ROUTES.home[locale]}
            className="inline-block bg-tartan-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-betis-verde-dark transition-colors"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
