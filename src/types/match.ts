// Football-Data.org API type definitions
// Based on the actual API response structure from Football-Data.org

type MatchStatus =
  | "SCHEDULED"
  | "TIMED"
  | "IN_PLAY"
  | "PAUSED"
  | "FINISHED"
  | "SUSPENDED"
  | "POSTPONED"
  | "CANCELLED"
  | "AWARDED";

interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string; // Three Letter Acronym
  crest: string;
}

interface Competition {
  id: number;
  name: string;
  code: string;
  type: string;
  emblem: string;
}

interface Season {
  id: number;
  startDate: string;
  endDate: string;
  currentMatchday: number;
  winner?: Team;
}

interface Score {
  winner?: "HOME_TEAM" | "AWAY_TEAM" | "DRAW";
  duration: "REGULAR" | "EXTRA_TIME" | "PENALTY_SHOOTOUT";
  fullTime: {
    home: number | null;
    away: number | null;
  };
  halfTime: {
    home: number | null;
    away: number | null;
  };
  extraTime?: {
    home: number | null;
    away: number | null;
  };
  penalties?: {
    home: number | null;
    away: number | null;
  };
}

interface Referee {
  id: number;
  name: string;
  type: string;
  nationality: string;
}

interface Odds {
  msg: string;
}

// Main match interface based on Football-Data.org API
export interface Match {
  id: number;
  utcDate: string;
  status: MatchStatus;
  matchday: number;
  stage: string;
  group?: string;
  lastUpdated: string;
  homeTeam: Team;
  awayTeam: Team;
  score: Score;
  goals?: unknown[]; // Goals are in premium tier (not available in free tier)
  bookings?: unknown[]; // Bookings are in premium tier (not available in free tier)
  substitutions?: unknown[]; // Substitutions are in premium tier (not available in free tier)
  odds?: Odds;
  referees?: Referee[];
  competition: Competition;
  season: Season;
}

// Enhanced match card props
export interface MatchCardProps {
  readonly id: number;
  readonly opponent: string;
  readonly date: string;
  readonly competition: string;
  readonly isHome: boolean;
  readonly result?: string;
  readonly status: MatchStatus;
  readonly matchday?: number;
  readonly opponentCrest?: string;
  readonly competitionEmblem?: string;
  readonly score?: {
    home: number | null;
    away: number | null;
  };
}
