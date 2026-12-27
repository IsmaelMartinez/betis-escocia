"use client";

import React from "react";
import { ErrorBoundaryFallback } from "./ErrorMessage";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: {
    title: "Error al cargar los datos",
    text: "Ha ocurrido un problema al obtener la información de los partidos.",
    retry: "Intentar de nuevo",
  },
  en: {
    title: "The data could not be loaded",
    text: "There was a problem getting the match information.",
    retry: "Try again",
  },
};

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ErrorBoundaryProps {
  readonly children: React.ReactNode;
  readonly fallback?: React.ComponentType<{
    error: Error;
    resetError: () => void;
  }>;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error details for debugging
    console.error("Error Boundary caught an error:", error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      const FallbackComponent = this.props.fallback || ErrorBoundaryFallback;
      return (
        <FallbackComponent
          error={this.state.error}
          resetError={this.resetError}
        />
      );
    }

    return this.props.children;
  }
}

// API Error Fallback Component
function ApiErrorFallback({ resetError }: { readonly resetError: () => void }) {
  const t = TEXT[useLocale()];
  return (
    <div className="min-h-[200px] flex items-center justify-center p-4">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full text-center">
        <div className="text-red-600 mb-4">
          <svg
            className="h-8 w-8 mx-auto"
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
        </div>
        <h3 className="text-lg font-semibold text-red-900 mb-2">{t.title}</h3>
        <p className="text-red-700 mb-4 text-sm">{t.text}</p>
        <button
          onClick={resetError}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          {t.retry}
        </button>
      </div>
    </div>
  );
}

// Specific error boundary for API-related errors
export function ApiErrorBoundary({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return <ErrorBoundary fallback={ApiErrorFallback}>{children}</ErrorBoundary>;
}
