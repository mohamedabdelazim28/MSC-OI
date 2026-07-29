export const queryKeys = {
  courses: ['courses'] as const,
  coursesHub: ['courses', 'hub'] as const,
  coursesSearch: (query: string, tracks: string[], levels: string[]) => ['courses', 'search', query, tracks, levels] as const,
  course: (slug: string) => ['courses', slug] as const,
  gameOverview: ['game', 'overview'] as const,
  dashboard: ['dashboard'] as const
};
