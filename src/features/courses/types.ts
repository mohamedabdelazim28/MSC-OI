export type LectureType = 'video' | 'article' | 'quiz';
export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseTrack = 'Frontend' | 'Backend' | 'UI/UX' | 'Cybersecurity' | 'Game Development';
export type Difficulty = 'Starter' | 'Core' | 'Pro' | 'Arena';
export type ReleaseStatus = 'continue' | 'recommended' | 'trending' | 'new' | 'popular' | 'boost' | 'career' | 'community';

export type LectureSection = {
  title: string;
  body: string;
};

export type QuizOption = {
  id: string;
  label: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
};

export type LectureContent = {
  summary: string;
  objectives: string[];
  practice: string[];
  transcript?: string[];
  sections?: LectureSection[];
  quiz?: QuizQuestion[];
};

export type Lecture = {
  id: string;
  title: string;
  type: LectureType;
  durationMinutes: number;
  completed?: boolean;
  content?: LectureContent;
};

export type Chapter = {
  id: string;
  title: string;
  lectures: Lecture[];
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: CourseLevel;
  track: CourseTrack | string;
  progress: number;
  chapters: Chapter[];
  category?: string;
  tags?: string[];
  durationMinutes?: number;
  instructor?: string;
  enrolledCount?: number;
  rating?: number;
  saved?: boolean;
  releaseStatus?: ReleaseStatus[];
  trendingScore?: number;
  communityScore?: number;
  difficulty?: Difficulty;
  image?: string;
  outcomes?: string[];
  roomIds?: string[];
  projectIds?: string[];
  challengeIds?: string[];
};

export type LearnerProfile = {
  id: string;
  name: string;
  primaryTrack: CourseTrack;
  interests: string[];
  adjacentInterests: string[];
  savedCourseIds: string[];
  completedCourseIds: string[];
};

export type FeedRail = {
  id: string;
  title: string;
  subtitle: string;
  courses: Course[];
};

export type RoadmapNode = {
  id: string;
  title: string;
  status: 'completed' | 'active' | 'locked';
  skill: string;
  xp: number;
};

export type TrackEcosystem = {
  id: string;
  track: CourseTrack;
  tagline: string;
  nodes: RoadmapNode[];
  projects: string[];
  mentors: Array<{name: string; focus: string; recommendation: string}>;
  badges: string[];
};

export type ArenaChallenge = {
  id: string;
  title: string;
  type: 'CSS Battle' | 'JS Challenge' | 'UI Recreation' | 'API Speedrun' | 'Security CTF' | 'Game Jam';
  rank: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Legend';
  reward: string;
  timerMinutes: number;
  participants: number;
};

export type LearningRoom = {
  id: string;
  title: string;
  track: CourseTrack;
  mode: 'Live Chat' | 'Study Group' | 'Mentor Room' | 'Pair Programming' | 'Discussion' | 'Whiteboard' | 'Live Event';
  membersOnline: number;
  nextEvent: string;
};

export type StudentProject = {
  id: string;
  title: string;
  track: CourseTrack;
  status: 'Showcase' | 'Recruiting' | 'Review' | 'Forkable';
  upvotes: number;
  teammatesNeeded: string[];
  summary: string;
};

export type AiTool = {
  id: string;
  title: string;
  description: string;
  action: string;
};

export type CoursesHubData = {
  profile: LearnerProfile;
  rails: FeedRail[];
  tracks: TrackEcosystem[];
  arena: {
    season: string;
    streak: number;
    xp: number;
    leaderboard: Array<{rank: number; name: string; score: number; badge: string}>;
    challenges: ArenaChallenge[];
  };
  rooms: LearningRoom[];
  projects: StudentProject[];
  aiTools: AiTool[];
};
