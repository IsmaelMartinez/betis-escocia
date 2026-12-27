"use client";

import { AlertCircle, RefreshCw, WifiOff } from "lucide-react";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: {
    retry: "Intentar de nuevo",
    title: "¡Ups! Algo ha salido mal",
    unexpected: "Ha ocurrido un error inesperado",
    reload: "Recargar página",
  },
  en: {
    retry: "Try again",
    title: "Oops! Something went wrong",
    unexpected: "An unexpected error has occurred",
    reload: "Reload page",
  },
};

interface ErrorMessageProps {
  readonly title?: string;
  readonly message: string;
  readonly type?: "error" | "warning" | "offline";
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
  readonly className?: string;
}

export default function ErrorMessage({
  title,
  message,
  type = "error",
  onRetry,
  retryLabel,
  className = "",
}: ErrorMessageProps) {
  const t = TEXT[useLocale()];
  const getStyles = () => {
    switch (type) {
      case "warning":
        return {
          container: "bg-yellow-50 border-yellow-200 text-yellow-800",
          icon: "text-yellow-500",
          button: "bg-yellow-600 hover:bg-yellow-700 text-white",
        };
      case "offline":
        return {
          container: "bg-gray-50 border-gray-200 text-gray-800",
          icon: "text-gray-500",
          button: "bg-gray-600 hover:bg-gray-700 text-white",
        };
      default:
        return {
          container: "bg-red-50 border-red-200 text-red-800",
          icon: "text-red-500",
          button: "bg-red-600 hover:bg-red-700 text-white",
        };
    }
  };

  const styles = getStyles();

  const getIcon = () => {
    if (type === "offline") {
      return <WifiOff className={`h-5 w-5 ${styles.icon}`} />;
    }
    return <AlertCircle className={`h-5 w-5 ${styles.icon}`} />;
  };

  return (
    <div className={`rounded-lg border p-4 ${styles.container} ${className}`}>
      <div className="flex items-start space-x-3">
        {getIcon()}
        <div className="flex-1">
          {title && <h3 className="text-sm font-medium mb-1">{title}</h3>}
          <p className="text-sm">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className={`mt-3 inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md ${styles.button} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors`}
            >
              <RefreshCw className="h-4 w-4 mr-1" />
              {retryLabel ?? t.retry}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Error boundary fallback component
export function ErrorBoundaryFallback({
  error,
  resetError,
}: {
  readonly error: Error;
  readonly resetError: () => void;
}) {
  const t = TEXT[useLocale()];
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <ErrorMessage
          title={t.title}
          message={`${t.unexpected}: ${error.message}`}
          onRetry={resetError}
          retryLabel={t.reload}
          className="text-center"
        />
      </div>
    </div>
  );
}
