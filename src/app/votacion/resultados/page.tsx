import type { Metadata } from "next";
import ResultsView, {
  type ResultsState,
} from "@/components/votacion/ResultsView";
import { log } from "@/lib/utils/logger";
import {
  emptyResults,
  getResults,
  getStoreConfig,
  isVotingClosed,
  storeKeys,
  type Results,
} from "@/lib/votacion/store";

// Read from Redis on every visit, so the page always shows the latest votes.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resultados de la votación",
  robots: { index: false, follow: false },
};

export default async function ResultadosPage() {
  let state: ResultsState = "ok";
  let results: Results = emptyResults();
  if (!getStoreConfig()) {
    state = "unconfigured";
  } else {
    try {
      results = (await getResults()).results;
    } catch (e) {
      log.error("votacion resultados failed", e);
      state = "error";
    }
  }
  return (
    <ResultsView
      results={results}
      state={state}
      closed={isVotingClosed()}
      round={storeKeys().round}
      updatedAt={new Date()}
    />
  );
}
