export type GameTrack =
  | 'Frontend'
  | 'Backend'
  | 'Game Dev'
  | 'UI/UX'
  | 'Mobile'
  | 'Cyber Security';

export type GameMode = 'Normal' | 'Ranked';

export type GameState =
  | 'setup'
  | 'queueing'
  | 'countdown'
  | 'playing'
  | 'complete';

export type TimeMode = 3 | 5 | 10 | 15;

export type RunFormatId = 'flash' | 'standard' | 'tactical' | 'endurance';

export type RunFormat = {
  id: RunFormatId;
  label: string;
  minutes: TimeMode;
  questionCount: number;
  xpMultiplier: number;
  rankedStake: number;
  description: string;
};

export type Rank =
  | 'Noobie'
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'Diamond'
  | 'Master'
  | 'Grandmaster'
  | 'Cosmic'
  | 'Beyond Cosmic';

export type Division = 'III' | 'II' | 'I';

export type RankDefinition = {
  rank: Rank;
  minRp: number;
  maxRp: number | null;
  mark: string;
};

export type RankedSeason = {
  id: string;
  name: string;
  number: number;
  startsAt: string;
  endsAt: string;
  status: 'Live' | 'Upcoming' | 'Complete';
  participants: number;
};

export type LeaderboardEntry = {
  id: string;
  position: number;
  name: string;
  handle: string;
  track: GameTrack;
  rank: Rank;
  division: Division;
  xp: number;
  rp: number;
  wins: number;
  losses: number;
  accuracy: number;
  streak: number;
  runFormat: RunFormatId;
  rpDelta: number;
  positionDelta: number;
  isCurrentUser?: boolean;
};

export type GameProfile = {
  id: string;
  name: string;
  handle: string;
  primaryTrack: GameTrack;
  rank: Rank;
  division: Division;
  xp: number;
  rp: number;
  wins: number;
  losses: number;
  accuracy: number;
  streak: number;
  bestStreak: number;
  leaderboardPosition: number;
  positionDelta: number;
  placementMatchesRemaining: number;
};

export type GameQuestion = {
  id: string;
  track: GameTrack;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  difficulty: 'Warmup' | 'Core' | 'Boss';
  xp: number;
};

export type MatchHistoryEntry = {
  id: string;
  playedAt: string;
  track: GameTrack;
  mode: GameMode;
  runFormat: RunFormatId;
  result: 'Win' | 'Loss' | 'Personal best';
  accuracy: number;
  xpDelta: number;
  rpDelta: number;
};
