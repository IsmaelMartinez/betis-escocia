"use client";

import { useLocale } from "@/lib/i18n/useLocale";

interface LoadingSpinnerProps {
  readonly size?: "sm" | "md" | "lg";
  readonly className?: string;
  readonly label?: string;
}

export default function LoadingSpinner({
  size = "md",
  className = "",
  label,
}: LoadingSpinnerProps) {
  const locale = useLocale();
  // null or "" hides the text; leaving it out shows the default.
  const text =
    label === undefined
      ? locale === "es"
        ? "Cargando..."
        : "Loading..."
      : label;
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-gray-300 border-t-betis-verde`}
        aria-label={text}
      />
      {text && <p className="mt-2 text-sm text-gray-600">{text}</p>}
    </div>
  );
}
