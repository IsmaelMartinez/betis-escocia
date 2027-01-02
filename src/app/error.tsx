"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: {
    title: "Algo salió mal",
    text: "Ha ocurrido un error inesperado. Por favor, intenta de nuevo.",
    retry: "Intentar de nuevo",
    home: "Volver al inicio",
  },
  en: {
    title: "Something went wrong",
    text: "An unexpected error has occurred. Please try again.",
    retry: "Try again",
    home: "Back to the home page",
  },
};

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const locale = useLocale();
  const t = TEXT[locale];

  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-black text-red-600 mb-4">¡Oops!</h1>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.title}</h2>
          <p className="text-gray-600 mb-8">{t.text}</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => reset()}
            className="inline-block bg-tartan-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-betis-verde-dark transition-colors mr-4"
          >
            {t.retry}
          </button>

          <Link
            href={ROUTES.home[locale]}
            className="inline-block bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-betis-verde-dark transition-colors"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
