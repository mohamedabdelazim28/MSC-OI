import {
  aiTools,
  arenaChallenges,
  courses,
  getCoursesHubSeed,
  getPersonalizedRails,
  learnerProfile,
  learningRooms,
  studentProjects,
  trackEcosystems
} from '@/features/courses/mock';
import type {Course, CourseLevel, CourseTrack, LearnerProfile} from '@/features/courses/types';
import {dashboardSummary} from '@/features/dashboard/mock';
import {
  gameModes,
  gameProfile,
  gameQuestions,
  gameTracks,
  leaderboards,
  matchHistory,
  rankedSeason,
  rankDefinitions,
  ranks,
  runFormats,
  timeModes
} from '@/features/game/mock';

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getCourses() {
  await delay();
  return courses;
}

export async function getCoursesHub() {
  await delay();
  return getCoursesHubSeed();
}

export async function getPersonalizedCourseFeed(profile: LearnerProfile = learnerProfile) {
  await delay();
  return getPersonalizedRails(profile);
}

export async function searchCourses(
  query = '',
  filters: {tracks?: CourseTrack[]; levels?: CourseLevel[]; tags?: string[]} = {}
) {
  await delay();
  const normalizedQuery = query.trim().toLowerCase();

  return courses.filter((course: Course) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [course.title, course.description, course.track, course.category, ...(course.tags ?? [])]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery);
    const matchesTrack = !filters.tracks?.length || filters.tracks.includes(course.track as CourseTrack);
    const matchesLevel = !filters.levels?.length || filters.levels.includes(course.level);
    const matchesTags = !filters.tags?.length || filters.tags.some((tag) => course.tags?.includes(tag));

    return matchesQuery && matchesTrack && matchesLevel && matchesTags;
  });
}

export async function getTrackEcosystems() {
  await delay();
  return trackEcosystems;
}

export async function getArenaOverview() {
  await delay();
  return getCoursesHubSeed().arena;
}

export async function getLearningRooms() {
  await delay();
  return learningRooms;
}

export async function getProjectsMarketplace() {
  await delay();
  return studentProjects;
}

export async function getAiLearningLayer() {
  await delay();
  return aiTools;
}

export async function getCourseBySlug(slug: string) {
  await delay();
  return courses.find((course) => course.slug === slug) ?? null;
}

export async function getGameOverview() {
  await delay();
  return {
    tracks: gameTracks,
    modes: gameModes,
    ranks,
    timeModes,
    runFormats,
    rankDefinitions,
    season: rankedSeason,
    leaderboards,
    matchHistory,
    questions: gameQuestions,
    profile: gameProfile
  };
}

export async function getDashboardSummary() {
  await delay();
  return dashboardSummary;
}
