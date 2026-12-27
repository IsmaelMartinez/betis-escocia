"use client";

import React from "react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: "Sin conexión a internet - Mostrando información guardada",
  en: "No internet connection - Showing saved information",
};

interface OfflineMessageProps {
  readonly isOnline: boolean;
}

export function OfflineMessage({ isOnline }: OfflineMessageProps) {
  const locale = useLocale();
  if (isOnline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white p-2 text-center text-sm font-medium shadow-lg">
      <div className="flex items-center justify-center space-x-2">
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>{TEXT[locale]}</span>
      </div>
    </div>
  );
}

export function OfflineDetector() {
  const isOnline = useOnlineStatus();

  return <OfflineMessage isOnline={isOnline} />;
}

export default OfflineDetector;
