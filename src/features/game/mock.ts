import type {
  GameMode,
  GameProfile,
  GameQuestion,
  GameTrack,
  LeaderboardEntry,
  MatchHistoryEntry,
  Rank,
  RankedSeason,
  RankDefinition,
  RunFormat,
  TimeMode
} from './types';

export const gameTracks: GameTrack[] = [
  'Frontend',
  'Backend',
  'Game Dev',
  'UI/UX',
  'Mobile',
  'Cyber Security'
];

export const gameTrackCards = [
  {
    index: '01',
    name: 'Frontend',
    href: '/game?track=frontend',
    variant: 'variant-1',
    eyebrow: 'Track 01',
    previewTitle: 'Frontend',
    previewDescription: 'Build interfaces, components, state flows, and production-ready UI behavior.',
    images: ['/work/work_1_1.jpg', '/work/work_1_2.jpg', '/work/work_1_3.jpg']
  },
  {
    index: '02',
    name: 'Backend',
    href: '/game?track=backend',
    variant: 'variant-2',
    eyebrow: 'Track 02',
    previewTitle: 'Backend',
    previewDescription: 'Work through APIs, databases, architecture, auth, and service reliability.',
    images: ['/work/work_2_1.jpg', '/work/work_2_2.jpg', '/work/work_2_3.jpg']
  },
  {
    index: '03',
    name: 'Game Dev',
    href: '/game?track=game-dev',
    variant: 'variant-2',
    eyebrow: 'Track 03',
    previewTitle: 'Game Dev',
    previewDescription: 'Solve mechanics, rendering, loops, optimization, and gameplay systems.',
    images: ['/work/work_3_1.jpg', '/work/work_3_2.jpg', '/work/work_3_3.jpg']
  },
  {
    index: '04',
    name: 'UI / UX',
    href: '/game?track=ui-ux',
    variant: 'variant-3',
    eyebrow: 'Track 04',
    previewTitle: 'UI / UX',
    previewDescription: 'Focus on interaction patterns, flows, usability, and visual product decisions.',
    images: ['/work/work_4_1.jpg', '/work/work_4_2.jpg', '/work/work_4_3.jpg']
  },
  {
    index: '05',
    name: 'Mobile',
    href: '/game?track=mobile',
    variant: 'variant-1',
    eyebrow: 'Track 05',
    previewTitle: 'Mobile',
    previewDescription: 'Practice app architecture, native constraints, performance, and responsive touch flows.',
    images: ['/work/work_5_1.jpg', '/work/work_5_2.jpg', '/work/work_5_3.jpg']
  },
  {
    index: '06',
    name: 'Cyber Security',
    href: '/game?track=cyber-security',
    variant: 'variant-2',
    eyebrow: 'Track 06',
    previewTitle: 'Cyber Security',
    previewDescription: 'Train on threats, hardening, incident response, and secure engineering basics.',
    images: ['/work/work_6_1.jpg', '/work/work_6_2.jpg', '/work/work_6_3.jpg']
  }
];

export const gameModes: Array<{mode: GameMode; reward: string}> = [
  {mode: 'Normal', reward: 'XP only'},
  {mode: 'Ranked', reward: 'XP + RP'}
];

export const runFormats: RunFormat[] = [
  {
    id: 'flash',
    label: 'Flash',
    minutes: 3,
    questionCount: 4,
    xpMultiplier: 1,
    rankedStake: 18,
    description: 'Four rapid prompts with the smallest RP swing.'
  },
  {
    id: 'standard',
    label: 'Standard',
    minutes: 5,
    questionCount: 4,
    xpMultiplier: 1.15,
    rankedStake: 28,
    description: 'The core ranked format with balanced time pressure.'
  },
  {
    id: 'tactical',
    label: 'Tactical',
    minutes: 10,
    questionCount: 4,
    xpMultiplier: 1.35,
    rankedStake: 42,
    description: 'More thinking time with a larger ranked outcome.'
  },
  {
    id: 'endurance',
    label: 'Endurance',
    minutes: 15,
    questionCount: 4,
    xpMultiplier: 1.6,
    rankedStake: 60,
    description: 'High-stakes boss prompts for deliberate runs.'
  }
];

export const timeModes: TimeMode[] = runFormats.map((format) => format.minutes);

export const ranks: Rank[] = [
  'Noobie',
  'Bronze',
  'Silver',
  'Gold',
  'Platinum',
  'Diamond',
  'Master',
  'Grandmaster',
  'Cosmic',
  'Beyond Cosmic'
];

export const rankDefinitions: RankDefinition[] = [
  {rank: 'Noobie', minRp: 0, maxRp: 299, mark: 'N0'},
  {rank: 'Bronze', minRp: 300, maxRp: 749, mark: 'B3'},
  {rank: 'Silver', minRp: 750, maxRp: 1299, mark: 'S2'},
  {rank: 'Gold', minRp: 1300, maxRp: 1999, mark: 'G1'},
  {rank: 'Platinum', minRp: 2000, maxRp: 2799, mark: 'P1'},
  {rank: 'Diamond', minRp: 2800, maxRp: 3699, mark: 'D1'},
  {rank: 'Master', minRp: 3700, maxRp: 4699, mark: 'M1'},
  {rank: 'Grandmaster', minRp: 4700, maxRp: 5799, mark: 'GM'},
  {rank: 'Cosmic', minRp: 5800, maxRp: 6999, mark: 'C0'},
  {rank: 'Beyond Cosmic', minRp: 7000, maxRp: null, mark: 'BC'}
];

export const rankedSeason: RankedSeason = {
  id: 'signal-surge-04',
  name: 'Signal Surge',
  number: 4,
  startsAt: '2026-07-01T00:00:00.000Z',
  endsAt: '2026-08-31T21:59:59.000Z',
  status: 'Live',
  participants: 2847
};

export const gameProfile: GameProfile = {
  id: 'player-lina-hassan',
  name: 'Lina Hassan',
  handle: '@linacodes',
  primaryTrack: 'Frontend',
  rank: 'Silver',
  division: 'II',
  xp: 8420,
  rp: 1180,
  wins: 37,
  losses: 14,
  accuracy: 78,
  streak: 4,
  bestStreak: 9,
  leaderboardPosition: 5,
  positionDelta: 3,
  placementMatchesRemaining: 0
};

export const leaderboards: LeaderboardEntry[] = [
  {id: 'mariam-a', position: 1, name: 'Mariam Adel', handle: '@mariamui', track: 'Frontend', rank: 'Diamond', division: 'I', xp: 42100, rp: 3540, wins: 84, losses: 19, accuracy: 91, streak: 11, runFormat: 'standard', rpDelta: 72, positionDelta: 0},
  {id: 'youssef-h', position: 2, name: 'Youssef Hany', handle: '@youssefapi', track: 'Backend', rank: 'Diamond', division: 'II', xp: 39800, rp: 3310, wins: 78, losses: 24, accuracy: 88, streak: 7, runFormat: 'tactical', rpDelta: 54, positionDelta: 2},
  {id: 'nour-s', position: 3, name: 'Nour Samir', handle: '@noursec', track: 'Cyber Security', rank: 'Diamond', division: 'III', xp: 35120, rp: 2980, wins: 71, losses: 26, accuracy: 86, streak: 6, runFormat: 'endurance', rpDelta: 38, positionDelta: -1},
  {id: 'omar-k', position: 4, name: 'Omar Khaled', handle: '@omargames', track: 'Game Dev', rank: 'Platinum', division: 'I', xp: 31880, rp: 2670, wins: 69, losses: 31, accuracy: 84, streak: 3, runFormat: 'flash', rpDelta: 44, positionDelta: 1},
  {id: 'player-lina-hassan', position: 5, name: 'Lina Hassan', handle: '@linacodes', track: 'Frontend', rank: 'Silver', division: 'II', xp: 8420, rp: 1180, wins: 37, losses: 14, accuracy: 78, streak: 4, runFormat: 'standard', rpDelta: 46, positionDelta: 3, isCurrentUser: true},
  {id: 'farah-m', position: 6, name: 'Farah Mahmoud', handle: '@farahmobile', track: 'Mobile', rank: 'Silver', division: 'II', xp: 11940, rp: 1165, wins: 35, losses: 18, accuracy: 80, streak: 2, runFormat: 'standard', rpDelta: 22, positionDelta: -2},
  {id: 'ahmed-r', position: 7, name: 'Ahmed Reda', handle: '@redabackend', track: 'Backend', rank: 'Silver', division: 'III', xp: 10820, rp: 1104, wins: 33, losses: 17, accuracy: 77, streak: 1, runFormat: 'tactical', rpDelta: -18, positionDelta: -1},
  {id: 'salma-t', position: 8, name: 'Salma Tarek', handle: '@salmaflows', track: 'UI/UX', rank: 'Silver', division: 'III', xp: 10110, rp: 1068, wins: 31, losses: 20, accuracy: 82, streak: 5, runFormat: 'endurance', rpDelta: 31, positionDelta: 4},
  {id: 'ziad-e', position: 9, name: 'Ziad Emad', handle: '@ziadfrontend', track: 'Frontend', rank: 'Silver', division: 'III', xp: 9940, rp: 1012, wins: 29, losses: 21, accuracy: 76, streak: 0, runFormat: 'flash', rpDelta: -12, positionDelta: -3},
  {id: 'jana-n', position: 10, name: 'Jana Nabil', handle: '@janasec', track: 'Cyber Security', rank: 'Bronze', division: 'I', xp: 8760, rp: 744, wins: 27, losses: 22, accuracy: 74, streak: 2, runFormat: 'standard', rpDelta: 19, positionDelta: 1},
  {id: 'ali-w', position: 11, name: 'Ali Wael', handle: '@aliux', track: 'UI/UX', rank: 'Bronze', division: 'I', xp: 8120, rp: 710, wins: 25, losses: 25, accuracy: 72, streak: 1, runFormat: 'tactical', rpDelta: 8, positionDelta: 0},
  {id: 'reem-f', position: 12, name: 'Reem Fathy', handle: '@reemmobile', track: 'Mobile', rank: 'Bronze', division: 'II', xp: 7640, rp: 668, wins: 24, losses: 26, accuracy: 70, streak: 0, runFormat: 'flash', rpDelta: -9, positionDelta: -1}
];

export const matchHistory: MatchHistoryEntry[] = [
  {id: 'match-1048', playedAt: '2026-07-16T18:40:00.000Z', track: 'Frontend', mode: 'Ranked', runFormat: 'standard', result: 'Win', accuracy: 100, xpDelta: 520, rpDelta: 46},
  {id: 'match-1041', playedAt: '2026-07-15T20:15:00.000Z', track: 'Frontend', mode: 'Ranked', runFormat: 'flash', result: 'Personal best', accuracy: 75, xpDelta: 340, rpDelta: 24},
  {id: 'match-1029', playedAt: '2026-07-13T19:05:00.000Z', track: 'UI/UX', mode: 'Normal', runFormat: 'tactical', result: 'Win', accuracy: 75, xpDelta: 410, rpDelta: 0},
  {id: 'match-1017', playedAt: '2026-07-11T17:20:00.000Z', track: 'Frontend', mode: 'Ranked', runFormat: 'standard', result: 'Loss', accuracy: 50, xpDelta: 190, rpDelta: -18}
];

export const gameQuestions: GameQuestion[] = [
  {
    id: 'frontend-accessible-button',
    track: 'Frontend',
    prompt: 'Which button pattern is safest for a real clickable action in a React interface?',
    options: ['A styled div with onClick', 'A semantic button with type and visible focus state', 'A span with role text', 'An anchor without href'],
    answerIndex: 1,
    explanation: 'A real button gives keyboard support, semantics, focus, and form behavior by default.',
    difficulty: 'Warmup',
    xp: 90
  },
  {
    id: 'frontend-state-source',
    track: 'Frontend',
    prompt: 'A filter changes the visible course cards. Where should the selected filter usually live?',
    options: ['In CSS variables only', 'In component state or URL state', 'In localStorage only', 'Inside every card object'],
    answerIndex: 1,
    explanation: 'UI state or URL state keeps rendering predictable and shareable without duplicating data.',
    difficulty: 'Core',
    xp: 130
  },
  {
    id: 'backend-idempotency',
    track: 'Backend',
    prompt: 'Which API behavior helps prevent duplicate purchases or submissions after a retry?',
    options: ['Longer JSON keys', 'Idempotency keys', 'Random status codes', 'Client-only validation'],
    answerIndex: 1,
    explanation: 'Idempotency keys let the server recognize a repeated request and return the same result.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'backend-auth-boundary',
    track: 'Backend',
    prompt: 'Where should permission checks for a protected resource be enforced?',
    options: ['Only in the button visibility', 'Only in browser routing', 'On the server/API boundary', 'In a README'],
    answerIndex: 2,
    explanation: 'The server must enforce authorization because client UI can be bypassed.',
    difficulty: 'Boss',
    xp: 180
  },
  {
    id: 'gamedev-loop',
    track: 'Game Dev',
    prompt: 'What belongs in the core game loop?',
    options: ['Update input/state, simulate, render', 'Install dependencies every frame', 'Reload assets every frame', 'Change monitor refresh rate'],
    answerIndex: 0,
    explanation: 'A game loop repeatedly updates state, simulates rules, and renders the result.',
    difficulty: 'Warmup',
    xp: 100
  },
  {
    id: 'gamedev-delta-time',
    track: 'Game Dev',
    prompt: 'Why do many games multiply movement by delta time?',
    options: ['To make sprites bigger', 'To keep motion consistent across frame rates', 'To disable collision', 'To make audio louder'],
    answerIndex: 1,
    explanation: 'Delta time normalizes movement so faster or slower machines do not change gameplay speed.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'uiux-error-copy',
    track: 'UI/UX',
    prompt: 'What makes an error state most useful?',
    options: ['Only red color', 'A clear cause and next action', 'A hidden icon', 'A random animation'],
    answerIndex: 1,
    explanation: 'Good error states explain what happened and how the user can recover.',
    difficulty: 'Warmup',
    xp: 90
  },
  {
    id: 'uiux-mobile-target',
    track: 'UI/UX',
    prompt: 'On mobile, what improves tap accuracy the most?',
    options: ['Tiny labels', 'Large enough touch targets and spacing', 'Negative letter spacing', 'Invisible controls'],
    answerIndex: 1,
    explanation: 'Touch targets need enough size and spacing to prevent accidental taps.',
    difficulty: 'Core',
    xp: 130
  },
  {
    id: 'mobile-offline',
    track: 'Mobile',
    prompt: 'A learning app should still show saved lessons without internet. What pattern helps?',
    options: ['Offline cache with sync states', 'Bigger splash screen', 'More gradients', 'Forcing app restart'],
    answerIndex: 0,
    explanation: 'Offline cache plus clear sync states keeps mobile workflows usable during network drops.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'mobile-performance',
    track: 'Mobile',
    prompt: 'Which choice usually improves list performance in a mobile app?',
    options: ['Render every item forever', 'Virtualized lists and stable item keys', 'Huge images without compression', 'Nested scroll views everywhere'],
    answerIndex: 1,
    explanation: 'Virtualization limits rendered work, and stable keys prevent unnecessary remounting.',
    difficulty: 'Boss',
    xp: 170
  },
  {
    id: 'cyber-xss',
    track: 'Cyber Security',
    prompt: 'What is a common defense against stored XSS?',
    options: ['Trust all user HTML', 'Output escaping and sanitization', 'Disable HTTPS', 'Use shorter passwords'],
    answerIndex: 1,
    explanation: 'Escaping output and sanitizing unsafe HTML reduces script injection risk.',
    difficulty: 'Core',
    xp: 150
  },
  {
    id: 'cyber-least-privilege',
    track: 'Cyber Security',
    prompt: 'What does least privilege mean?',
    options: ['Everyone is admin', 'Give only the access needed for the task', 'Hide all logs', 'Use one shared password'],
    answerIndex: 1,
    explanation: 'Least privilege limits damage if an account or service is compromised.',
    difficulty: 'Warmup',
    xp: 100
  },
  {
    id: 'frontend-layout-shift',
    track: 'Frontend',
    prompt: 'A course image loads late and pushes the page down. What prevents that layout shift?',
    options: ['Reserve its dimensions', 'Add more z-index', 'Use a larger font', 'Disable scrolling'],
    answerIndex: 0,
    explanation: 'Reserved dimensions give the browser stable geometry before the image finishes loading.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'frontend-server-state',
    track: 'Frontend',
    prompt: 'Which state is best handled by a query cache instead of duplicated component state?',
    options: ['An open menu', 'A fetched leaderboard', 'A hover state', 'A local form draft'],
    answerIndex: 1,
    explanation: 'Fetched server state benefits from shared caching, invalidation, and request lifecycle handling.',
    difficulty: 'Boss',
    xp: 180
  },
  {
    id: 'backend-index',
    track: 'Backend',
    prompt: 'A leaderboard frequently sorts by season ID and RP. What database change is most relevant?',
    options: ['A composite index', 'A longer table name', 'A client-side timeout', 'A new font'],
    answerIndex: 0,
    explanation: 'A composite index matching the filter and sort columns can make ranked reads substantially faster.',
    difficulty: 'Core',
    xp: 150
  },
  {
    id: 'backend-race-condition',
    track: 'Backend',
    prompt: 'Two requests update the same player RP at once. What protects the final value?',
    options: ['Optimistic UI alone', 'A transaction with concurrency control', 'A CSS transition', 'A random delay'],
    answerIndex: 1,
    explanation: 'Transactional concurrency control prevents lost updates when ranked results arrive together.',
    difficulty: 'Boss',
    xp: 190
  },
  {
    id: 'gamedev-object-pool',
    track: 'Game Dev',
    prompt: 'Why use an object pool for frequently spawned projectiles?',
    options: ['To reuse allocations', 'To change screen resolution', 'To mute audio', 'To remove input'],
    answerIndex: 0,
    explanation: 'Pooling reuses objects and reduces allocation and garbage collection spikes during play.',
    difficulty: 'Core',
    xp: 150
  },
  {
    id: 'gamedev-fixed-step',
    track: 'Game Dev',
    prompt: 'Which update strategy makes physics simulation more deterministic?',
    options: ['A fixed timestep', 'Random frame skips', 'Reloading scenes', 'Variable asset sizes'],
    answerIndex: 0,
    explanation: 'A fixed timestep gives physics a consistent simulation interval across rendered frame rates.',
    difficulty: 'Boss',
    xp: 185
  },
  {
    id: 'uiux-focus-order',
    track: 'UI/UX',
    prompt: 'What should keyboard focus order follow in a ranked-game setup panel?',
    options: ['Visual and task order', 'Alphabetical order', 'DOM order at random', 'Only the brightest controls'],
    answerIndex: 0,
    explanation: 'Focus should follow the visible task sequence so keyboard users receive the same hierarchy.',
    difficulty: 'Core',
    xp: 140
  },
  {
    id: 'uiux-color-state',
    track: 'UI/UX',
    prompt: 'A wrong answer is shown in violet. What else is required for accessibility?',
    options: ['A text or icon label', 'More saturation only', 'A longer animation', 'Smaller copy'],
    answerIndex: 0,
    explanation: 'State meaning must not rely on color alone; a clear label or icon carries the same information.',
    difficulty: 'Boss',
    xp: 175
  },
  {
    id: 'mobile-safe-area',
    track: 'Mobile',
    prompt: 'A sticky action sits above the phone home indicator. What should its spacing include?',
    options: ['The bottom safe-area inset', 'A negative margin', 'A fixed desktop gutter', 'No padding'],
    answerIndex: 0,
    explanation: 'Safe-area insets keep fixed controls clear of system gesture regions.',
    difficulty: 'Core',
    xp: 145
  },
  {
    id: 'mobile-background-sync',
    track: 'Mobile',
    prompt: 'A timer resumes after the app was backgrounded. What makes the displayed time reliable?',
    options: ['Derive it from an end timestamp', 'Decrement only while visible', 'Restart the timer', 'Store it in CSS'],
    answerIndex: 0,
    explanation: 'An end timestamp lets the UI recalculate accurate remaining time after background throttling.',
    difficulty: 'Boss',
    xp: 185
  },
  {
    id: 'cyber-rate-limit',
    track: 'Cyber Security',
    prompt: 'What helps limit automated attempts against a ranked-game sign-in endpoint?',
    options: ['Rate limiting with monitoring', 'Hiding the submit button', 'A longer animation', 'Client validation only'],
    answerIndex: 0,
    explanation: 'Server-side rate limiting and monitoring reduce brute-force volume and reveal abuse patterns.',
    difficulty: 'Core',
    xp: 150
  },
  {
    id: 'cyber-secret-storage',
    track: 'Cyber Security',
    prompt: 'Where should a production API secret used by the game service live?',
    options: ['A managed server-side secret store', 'A public client bundle', 'A CSS custom property', 'A README screenshot'],
    answerIndex: 0,
    explanation: 'Secrets belong in protected server-side configuration with controlled access and rotation.',
    difficulty: 'Boss',
    xp: 190
  }
];
