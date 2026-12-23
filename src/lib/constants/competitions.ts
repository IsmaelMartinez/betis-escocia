/**
 * How each competition is labelled on a match card. Colours come from the
 * Tartán bético palette, flat (no gradients), and each badge carries its own
 * text colour. LaLiga, which is nearly every fixture, uses saltire blue.
 */
export interface CompetitionConfig {
  badge: string;
  displayName: string;
  shortName: string;
}

interface CompetitionMatcher {
  match: (compLower: string) => boolean;
  config: CompetitionConfig;
}

const COMPETITION_MATCHERS: CompetitionMatcher[] = [
  {
    match: (c) => c.includes("liga") || c.includes("primera"),
    config: {
      badge: "bg-tartan-blue text-white",
      displayName: "LaLiga",
      shortName: "LaLiga",
    },
  },
  {
    match: (c) => c.includes("champions"),
    config: {
      badge: "bg-tartan-navy text-white",
      displayName: "Champions League",
      shortName: "UCL",
    },
  },
  {
    match: (c) => c.includes("europa") && !c.includes("conference"),
    config: {
      badge: "bg-tartan-purple text-white",
      displayName: "Europa League",
      shortName: "UEL",
    },
  },
  {
    match: (c) => c.includes("conference"),
    config: {
      badge: "bg-tartan-green text-white",
      displayName: "Conference League",
      shortName: "UECL",
    },
  },
  {
    match: (c) => c.includes("supercopa"),
    config: {
      badge: "bg-tartan-purple text-white",
      displayName: "Supercopa de España",
      shortName: "Supercopa",
    },
  },
  {
    match: (c) => c.includes("copa"),
    config: {
      badge: "bg-betis-oro text-tartan-navy",
      displayName: "Copa del Rey",
      shortName: "Copa",
    },
  },
];

const DEFAULT_CONFIG: CompetitionConfig = {
  badge: "bg-tartan-green text-white",
  displayName: "",
  shortName: "",
};

function getCompetitionConfig(competition: string): CompetitionConfig {
  const compLower = competition.toLowerCase();
  const matched = COMPETITION_MATCHERS.find((m) => m.match(compLower));
  if (matched) return matched.config;
  return {
    ...DEFAULT_CONFIG,
    displayName: competition,
    shortName: competition.substring(0, 8),
  };
}

export function getCompetitionBadge(competition: string): string {
  return getCompetitionConfig(competition).badge;
}

export function getCompetitionDisplayName(competition: string): string {
  return getCompetitionConfig(competition).displayName;
}
