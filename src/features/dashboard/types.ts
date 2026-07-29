import type {Course} from '@/features/courses/types';
import type {GameProfile, GameTrack, Rank} from '@/features/game/types';

export type DashboardLearner = {
  name: string;
  initials: string;
  memberId: string;
  primaryTrack: string;
  cohort: string;
  streakDays: number;
};

export type DashboardGoalDay = {
  label: string;
  state: 'complete' | 'current' | 'upcoming';
};

export type DashboardWeeklyGoal = {
  completedSessions: number;
  targetSessions: number;
  minutesLearned: number;
  days: DashboardGoalDay[];
};

export type DashboardCourse = Course & {
  nextLesson: string;
  nextLessonType: 'Video' | 'Article' | 'Quiz';
  nextLessonMinutes: number;
};

export type DashboardRankProgress = {
  season: string;
  position: number;
  memberCount: number;
  percentileLabel: string;
  nextRank: Rank;
  nextRankRp: number;
};

export type DashboardMatch = {
  id: string;
  title: string;
  track: GameTrack;
  result: 'Win' | 'Loss';
  score: number;
  accuracy: number;
  rpDelta: number;
  playedAt: string;
};

export type DashboardCommunitySignal = {
  id: string;
  code: string;
  label: string;
  title: string;
  description: string;
  timestamp: string;
};

export type DashboardScheduleItem = {
  id: string;
  day: string;
  date: string;
  time: string;
  title: string;
  type: string;
};

export type DashboardSummary = {
  learner: DashboardLearner;
  weeklyGoal: DashboardWeeklyGoal;
  continueLearning: DashboardCourse[];
  gameProfile: GameProfile;
  rankProgress: DashboardRankProgress;
  recentMatches: DashboardMatch[];
  communitySignals: DashboardCommunitySignal[];
  schedule: DashboardScheduleItem[];
};
