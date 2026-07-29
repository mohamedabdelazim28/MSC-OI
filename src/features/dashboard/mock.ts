import {courses} from '@/features/courses/mock';
import {gameProfile} from '@/features/game/mock';
import type {DashboardSummary} from './types';

const [frontendFoundations, reactSystems] = courses;

export const dashboardSummary: DashboardSummary = {
  learner: {
    name: 'Nour Hassan',
    initials: 'NH',
    memberId: 'MSC-OI-0248',
    primaryTrack: 'Frontend',
    cohort: 'Cairo / Season 04',
    streakDays: 9
  },
  weeklyGoal: {
    completedSessions: 4,
    targetSessions: 5,
    minutesLearned: 186,
    days: [
      {label: 'M', state: 'complete'},
      {label: 'T', state: 'complete'},
      {label: 'W', state: 'complete'},
      {label: 'T', state: 'complete'},
      {label: 'F', state: 'current'},
      {label: 'S', state: 'upcoming'},
      {label: 'S', state: 'upcoming'}
    ]
  },
  continueLearning: [
    {
      ...frontendFoundations,
      nextLesson: 'Accessible component patterns',
      nextLessonType: 'Video',
      nextLessonMinutes: 18
    },
    {
      ...reactSystems,
      nextLesson: 'Server and client boundaries',
      nextLessonType: 'Article',
      nextLessonMinutes: 12
    }
  ],
  gameProfile,
  rankProgress: {
    season: 'Season 04 / Build Under Pressure',
    position: 24,
    memberCount: 486,
    percentileLabel: 'Top 5%',
    nextRank: 'Gold',
    nextRankRp: 1400
  },
  recentMatches: [
    {
      id: 'state-machine-sprint',
      title: 'State Machine Sprint',
      track: 'Frontend',
      result: 'Win',
      score: 920,
      accuracy: 88,
      rpDelta: 42,
      playedAt: '12 min ago'
    },
    {
      id: 'css-grid-sigil',
      title: 'MSC Grid Sigil',
      track: 'Frontend',
      result: 'Win',
      score: 860,
      accuracy: 83,
      rpDelta: 31,
      playedAt: 'Yesterday'
    },
    {
      id: 'api-auth-boundary',
      title: 'API Auth Boundary',
      track: 'Backend',
      result: 'Loss',
      score: 610,
      accuracy: 64,
      rpDelta: -12,
      playedAt: '2 days ago'
    }
  ],
  communitySignals: [
    {
      id: 'checkpoint-complete',
      code: 'XP',
      label: 'Learning milestone',
      title: 'React Thinking checkpoint complete',
      description: 'You cleared the component-state review and earned 180 XP.',
      timestamp: 'Today / 14:20'
    },
    {
      id: 'mentor-room',
      code: 'RM',
      label: 'Community room',
      title: 'Pair UI Builders opened a seat',
      description: 'A frontend pairing session is available for your current track.',
      timestamp: 'Today / 18:00'
    },
    {
      id: 'project-signal',
      code: 'PJ',
      label: 'Project signal',
      title: 'Arena Scoreboard needs motion review',
      description: 'The student project team is looking for one frontend contributor.',
      timestamp: 'Tomorrow'
    }
  ],
  schedule: [
    {
      id: 'mentor-office-hours',
      day: 'SUN',
      date: '19',
      time: '20:00',
      title: 'Frontend mentor office hours',
      type: 'Mentor room'
    },
    {
      id: 'ranked-cup',
      day: 'THU',
      date: '23',
      time: '19:30',
      title: 'Weekly ranked cup',
      type: 'Arena event'
    },
    {
      id: 'project-critique',
      day: 'SAT',
      date: '25',
      time: '17:00',
      title: 'Student project critique',
      type: 'Community review'
    }
  ]
};
