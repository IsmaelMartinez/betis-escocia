"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { Match } from "@/types/match";
import {
  SCOTTISH_TIME,
  isKickoffConfirmed,
  matchDate,
  matchTime,
} from "@/lib/matches/kickoff";
import { REAL_BETIS_TEAM_ID } from "@/lib/constants/team";
import { useLocale } from "@/lib/i18n/useLocale";

const TEXT = {
  es: {
    result: (match: string, date: string) =>
      `¡${match}! 🟢⚪ Resultado del ${date}`,
    unconfirmed: "hora por confirmar",
    at: "a las",
    failed:
      "No se pudo compartir o copiar el enlace. Por favor, copia manualmente la URL de la página.",
    copied: "¡Copiado!",
    share: "Compartir",
  },
  en: {
    result: (match: string, date: string) =>
      `${match}! 🟢⚪ Result from ${date}`,
    unconfirmed: "kick-off time to be confirmed",
    at: "at",
    failed:
      "The link could not be shared or copied. Please copy the page address yourself.",
    copied: "Copied!",
    share: "Share",
  },
};

interface ShareMatchProps {
  match: Match;
  opponent: { name: string; crest: string };
}

export default function ShareMatch({ match, opponent }: ShareMatchProps) {
  const locale = useLocale();
  const t = TEXT[locale];
  const [copied, setCopied] = useState(false);

  const getMatchResult = (): string | null => {
    if (match.status !== "FINISHED") return null;

    const homeScore = match.score.fullTime.home;
    const awayScore = match.score.fullTime.away;

    if (homeScore === null || awayScore === null) return null;

    const isBetisHome = match.homeTeam.id === REAL_BETIS_TEAM_ID;
    return isBetisHome
      ? `${homeScore} - ${awayScore}`
      : `${awayScore} - ${homeScore}`;
  };

  const getShareText = (): string => {
    const result = getMatchResult();
    const date = matchDate(match.utcDate);

    if (result) {
      return `${t.result(`Real Betis ${result} ${opponent.name}`, date)} - Peña Bética Escocesa`;
    } else {
      if (!isKickoffConfirmed(match.status)) {
        return `Real Betis vs ${opponent.name} 🟢⚪ ${date} (${t.unconfirmed}) - Peña Bética Escocesa`;
      }
      return `Real Betis vs ${opponent.name} 🟢⚪ ${date} ${t.at} ${matchTime(match.utcDate)} (${SCOTTISH_TIME[locale]}) - Peña Bética Escocesa`;
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `Real Betis vs ${opponent.name}`,
      text: getShareText(),
      url: window.location.href,
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(
          `${getShareText()}\n\n${window.location.href}`,
        );
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(
          `${getShareText()}\n\n${window.location.href}`,
        );
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (clipboardError) {
        console.error("Error sharing or copying to clipboard:", clipboardError);
        // Show user-friendly error message
        alert(t.failed);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded bg-tartan-green px-5 py-2.5 font-display font-bold uppercase tracking-wide text-white hover:opacity-90"
    >
      {copied ? (
        <Check className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Share2 className="h-5 w-5" aria-hidden="true" />
      )}
      {copied ? t.copied : t.share}
    </button>
  );
}
