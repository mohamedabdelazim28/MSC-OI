'use client';

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {CSSProperties, ReactNode} from 'react';
import {useQuery} from '@tanstack/react-query';
import Button from '@/components/Button/Button';
import {getCoursesHub} from '@/lib/api';
import {queryKeys} from '@/lib/queryKeys';
import type {
  AiTool,
  ArenaChallenge,
  Course,
  CourseLevel,
  CourseTrack,
  FeedRail,
  LearningRoom,
  StudentProject,
  TrackEcosystem
} from './types';
import './CoursesHub.css';

const trackOptions: CourseTrack[] = ['Frontend', 'Backend', 'UI/UX', 'Cybersecurity', 'Game Development'];
const levelOptions: CourseLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

const formatDuration = (minutes = 0) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
};

function RailViewport({
  label,
  children,
  className = ''
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  const slide = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const directionMultiplier = window.getComputedStyle(rail).direction === 'rtl' ? -1 : 1;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({
      left: direction * directionMultiplier * Math.min(rail.clientWidth * 0.92, 560),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  };

  return (
    <div className={`hub-slider ${className ? `hub-slider--${className}` : ''}`}>
      <div className="hub-slider__controls" aria-label={`${label} controls`} role="group">
        <button aria-label={`Scroll ${label} backward`} onClick={() => slide(-1)} type="button">
          Prev
        </button>
        <button aria-label={`Scroll ${label} forward`} onClick={() => slide(1)} type="button">
          Next
        </button>
      </div>
      <div
        className={`hub-rail__scroll ${className}`}
        ref={railRef}
        tabIndex={0}
        aria-label={`${label} horizontal list`}
        role="region"
      >
        {children}
      </div>
    </div>
  );
}

function CourseCard({
  course,
  saved,
  onToggleSave,
  onPreview,
  variant = 'standard',
  index
}: {
  course: Course;
  saved: boolean;
  onToggleSave: (courseId: string) => void;
  onPreview: (course: Course) => void;
  variant?: 'featured' | 'standard' | 'compact' | 'search';
  index?: number;
}) {
  return (
    <article className={`course-card course-card--${variant}`} style={{'--course-image': `url(${course.image})`} as CSSProperties}>
      <div className="course-card__media">
        {typeof index === 'number' ? <span className="course-card__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> : null}
        <button
          aria-label={`${saved ? 'Remove saved course' : 'Save course'} ${course.title}`}
          aria-pressed={saved}
          className={`course-card__save ${saved ? 'is-saved' : ''}`}
          onClick={() => onToggleSave(course.id)}
          type="button"
        >
          {saved ? 'Saved' : 'Save'}
        </button>
        <button aria-label={`Quick preview ${course.title}`} className="course-card__preview" onClick={() => onPreview(course)} type="button">
          Quick preview
        </button>
      </div>
      <div className="course-card__body">
        <div className="course-card__meta">
          <span className="course-card__track">{course.track}</span>
          <span className="course-card__level">{course.level}</span>
          <span className="course-card__difficulty">{course.difficulty}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-card__tags">
          {(course.tags ?? []).slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="course-card__stats">
          <span className="course-card__duration">{formatDuration(course.durationMinutes)}</span>
          <span className="course-card__instructor">{course.instructor}</span>
          <span className="course-card__rating">{course.rating?.toFixed(1)} rating</span>
          <span className="course-card__enrolled">{course.enrolledCount?.toLocaleString()} enrolled</span>
        </div>
        <div className="course-card__progress-label">
          <span>{course.progress ? 'Progress' : 'Ready to start'}</span>
          <strong>{course.progress}%</strong>
        </div>
        <div
          aria-label={`${course.progress}% progress`}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={course.progress}
          className="course-card__progress"
          role="progressbar"
        >
          <span style={{width: `${course.progress}%`}} />
        </div>
        <Button href={`/courses/${course.slug}`} variant={course.progress ? 'cta' : 'secondary'}>
          {course.progress ? 'Resume' : 'Start'}
        </Button>
      </div>
    </article>
  );
}

function FeedRailSection({
  rail,
  savedIds,
  onToggleSave,
  onPreview,
  priority,
  sectionIndex
}: {
  rail: FeedRail;
  savedIds: Set<string>;
  onToggleSave: (courseId: string) => void;
  onPreview: (course: Course) => void;
  priority: 'featured' | 'standard' | 'compact';
  sectionIndex: number;
}) {
  return (
    <section className={`hub-rail hub-rail--${priority}`} aria-labelledby={`${rail.id}-title`}>
      <div className="hub-section-heading">
        <span className="hub-section-index" aria-hidden="true">{String(sectionIndex + 1).padStart(2, '0')}</span>
        <div>
          <p className="sm">Discovery rail</p>
          <h2 id={`${rail.id}-title`}>{rail.title}</h2>
        </div>
        <p>{rail.subtitle}</p>
      </div>
      <RailViewport label={rail.title}>
        {rail.courses.map((course, courseIndex) => (
          <CourseCard
            course={course}
            index={courseIndex}
            key={`${rail.id}-${course.id}`}
            onPreview={onPreview}
            onToggleSave={onToggleSave}
            saved={savedIds.has(course.id)}
            variant={priority === 'featured' && courseIndex === 0 ? 'featured' : priority === 'featured' ? 'standard' : priority}
          />
        ))}
      </RailViewport>
    </section>
  );
}

function TrackEcosystems({
  tracks,
  selectedTrack,
  selectedNode,
  onSelectTrack,
  onSelectNode,
  onViewLinkedCourses
}: {
  tracks: TrackEcosystem[];
  selectedTrack: CourseTrack;
  selectedNode: string | null;
  onSelectTrack: (track: CourseTrack) => void;
  onSelectNode: (nodeId: string) => void;
  onViewLinkedCourses: (track: CourseTrack) => void;
}) {
  const active = tracks.find((track) => track.track === selectedTrack) ?? tracks[0];
  const activeNode = active.nodes.find((node) => node.id === selectedNode)
    ?? active.nodes.find((node) => node.status === 'active')
    ?? active.nodes[0];
  const completedNodes = active.nodes.filter((node) => node.status === 'completed').length;
  const progress = Math.round((completedNodes / active.nodes.length) * 100);

  return (
    <section aria-labelledby="track-ecosystems-title" className="hub-band hub-band--dark">
      <div className="hub-section-heading">
        <span className="hub-section-index" aria-hidden="true">11</span>
        <div>
          <p className="sm">Track ecosystems</p>
          <h2 id="track-ecosystems-title">{active.track} Universe</h2>
        </div>
        <p>{active.tagline}</p>
      </div>

      <div className="track-tabs" role="group" aria-label="Course tracks">
        {tracks.map((track) => (
          <button
            aria-pressed={track.track === selectedTrack}
            className={track.track === selectedTrack ? 'is-active' : ''}
            key={track.id}
            onClick={() => onSelectTrack(track.track)}
            type="button"
          >
            {track.track}
          </button>
        ))}
      </div>

      <div className="ecosystem-grid">
        <div className="roadmap-board">
          <div className="roadmap-board__summary">
            <div>
              <span>Track progression</span>
              <strong>{completedNodes} of {active.nodes.length} skills mastered</strong>
            </div>
            <div
              aria-label={`${progress}% of ${active.track} skills completed`}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={progress}
              className="roadmap-board__meter"
              role="progressbar"
            >
              <span style={{'--roadmap-progress': `${progress}%`} as CSSProperties} />
            </div>
            <b>{progress}%</b>
          </div>
          <div className="roadmap-map" aria-label={`${active.track} skill roadmap`}>
            {active.nodes.map((node, index) => (
              <button
                aria-current={activeNode.id === node.id ? 'step' : undefined}
                className={`roadmap-node roadmap-node--${node.status} ${activeNode.id === node.id ? 'is-selected' : ''}`}
                disabled={node.status === 'locked'}
                key={node.id}
                onClick={() => onSelectNode(node.id)}
                style={{'--node-index': index} as CSSProperties}
                type="button"
              >
                <span className="roadmap-node__top">
                  <span className="roadmap-node__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="roadmap-node__status">{node.status}</span>
                </span>
                <strong>{node.title}</strong>
                <span className="roadmap-node__footer">
                  <small>{node.xp} XP</small>
                  <span aria-hidden="true" className="roadmap-node__signal" />
                </span>
              </button>
            ))}
          </div>
        </div>
        <aside className="mentor-panel">
          <div className="roadmap-inspector" aria-live="polite">
            <span>{activeNode.status} skill / {activeNode.xp} XP</span>
            <h3>{activeNode.title}</h3>
            <p>{activeNode.status === 'completed'
              ? 'Completed and contributing to your current track progress.'
              : activeNode.status === 'active'
                ? 'Your current checkpoint. Finish the linked lesson and practice run to advance.'
                : 'Complete the previous checkpoint to unlock this skill.'}</p>
            <button onClick={() => onViewLinkedCourses(active.track)} type="button">Show track courses</button>
          </div>
          <p className="sm">Mentor recommendations</p>
          {active.mentors.map((mentor) => (
            <div className="mentor-card" key={mentor.name}>
              <h3>{mentor.name}</h3>
              <p>{mentor.focus}</p>
              <span>{mentor.recommendation}</span>
            </div>
          ))}
          <div className="badge-cloud">
            {active.badges.map((badge) => (
              <span className="badge badge--premium" key={badge}>{badge}</span>
            ))}
          </div>
          <div className="project-list">
            {active.projects.map((project) => (
              <p key={project}>{project}</p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function ArenaSection({
  arena,
  selectedChallenge,
  onSelectChallenge
}: {
  arena: {
    season: string;
    streak: number;
    xp: number;
    leaderboard: Array<{rank: number; name: string; score: number; badge: string}>;
    challenges: ArenaChallenge[];
  };
  selectedChallenge: string;
  onSelectChallenge: (id: string) => void;
}) {
  const active = arena.challenges.find((challenge) => challenge.id === selectedChallenge) ?? arena.challenges[0];

  return (
    <section aria-labelledby="arena-title" className="hub-band hub-band--arena">
      <div className="hub-section-heading">
        <span className="hub-section-index" aria-hidden="true">12</span>
        <div>
          <p className="sm">Competitive Arena</p>
          <h2 id="arena-title">MSC OI Arena</h2>
        </div>
        <p>{arena.season}. Your profile: {arena.xp.toLocaleString()} XP, {arena.streak}-day streak.</p>
      </div>
      <div className="arena-dashboard">
        <div className="arena-metrics" aria-label="Arena profile summary" role="group">
          <div className="arena-metric arena-metric--season">
            <span>Current season</span>
            <strong>{arena.season}</strong>
          </div>
          <div className="arena-metric">
            <span>Profile XP</span>
            <strong>{arena.xp.toLocaleString()}</strong>
          </div>
          <div className="arena-metric">
            <span>Current streak</span>
            <strong>{arena.streak} days</strong>
          </div>
        </div>

        <div className="arena-workspace">
          <div className="arena-challenge-zone">
            <div className="challenge-detail">
              <p className="badge badge--accent">{active.rank} challenge</p>
              <h3>{active.title}</h3>
              <p>{active.reward}</p>
              <div className="challenge-detail__stats">
                <span>
                  <small>Players</small>
                  <strong>{active.participants}</strong>
                </span>
                <span>
                  <small>Format</small>
                  <strong>{active.type}</strong>
                </span>
              </div>
              <div className="timer-box">
                <span>Challenge timer</span>
                <strong>{active.timerMinutes}:00</strong>
              </div>
              <Button href="/game" variant="cta">Open submission system</Button>
            </div>

            <div className="arena-challenges">
              <div className="arena-challenges__heading">
                <div>
                  <p className="sm">Challenge rotation</p>
                  <h3>Choose your arena</h3>
                </div>
                <span>{arena.challenges.length} live events</span>
              </div>
              <div className="challenge-stack" aria-label="Arena challenges" role="group">
                {arena.challenges.map((challenge, index) => (
                  <button
                    aria-pressed={challenge.id === active.id}
                    className={challenge.id === active.id ? 'is-active' : ''}
                    key={challenge.id}
                    onClick={() => onSelectChallenge(challenge.id)}
                    type="button"
                  >
                    <span>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <span>{challenge.type}</span>
                    </span>
                    <strong>{challenge.title}</strong>
                    <small>{challenge.rank} / {challenge.timerMinutes} min / {challenge.participants} players</small>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="leaderboard-panel" role="list">
            <div className="leaderboard-panel__heading">
              <div>
                <p className="sm">Season leaderboard</p>
                <h3>Top competitors</h3>
              </div>
              <span>Top {arena.leaderboard.length}</span>
            </div>
            {arena.leaderboard.map((entry) => (
              <div className="leader-row" key={entry.rank} role="listitem">
                <span>#{entry.rank}</span>
                <strong>{entry.name}</strong>
                <small>{entry.score.toLocaleString()} / {entry.badge}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function RoomsSection({rooms}: {rooms: LearningRoom[]}) {
  return (
    <section aria-labelledby="learning-rooms-title" className="hub-band hub-band--rooms">
      <div className="hub-section-heading">
        <span className="hub-section-index" aria-hidden="true">13</span>
        <div>
          <p className="sm">Learning rooms</p>
          <h2 id="learning-rooms-title">Discord-like study spaces</h2>
        </div>
        <p>Live chat, study groups, mentor rooms, pair programming, threads, whiteboards, and events.</p>
      </div>
      <RailViewport label="Learning rooms" className="room-grid">
        {rooms.map((room) => (
          <article className="room-card" key={room.id}>
            <span>{room.mode}</span>
            <h3>{room.title}</h3>
            <p>{room.track}</p>
            <strong>{room.membersOnline} online</strong>
            <small>{room.nextEvent}</small>
          </article>
        ))}
      </RailViewport>
    </section>
  );
}

function ProjectsSection({projects}: {projects: StudentProject[]}) {
  return (
    <section aria-labelledby="projects-marketplace-title" className="hub-band hub-band--dark hub-band--projects">
      <div className="hub-section-heading">
        <span className="hub-section-index" aria-hidden="true">14</span>
        <div>
          <p className="sm">Projects marketplace</p>
          <h2 id="projects-marketplace-title">Build, fork, recruit, review</h2>
        </div>
        <p>GitHub meets Behance meets Product Hunt for MSC OI student builds.</p>
      </div>
      <RailViewport label="Student projects" className="project-market">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <span>{project.status}</span>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div>{project.teammatesNeeded.map((need) => <small key={need}>{need}</small>)}</div>
            <strong>{project.upvotes} upvotes</strong>
          </article>
        ))}
      </RailViewport>
    </section>
  );
}

function AiLayerSection({tools}: {tools: AiTool[]}) {
  return (
    <section aria-labelledby="ai-learning-layer-title" className="hub-band hub-band--ai">
      <div className="hub-section-heading">
        <span className="hub-section-index" aria-hidden="true">15</span>
        <div>
          <p className="sm">AI learning layer</p>
          <h2 id="ai-learning-layer-title">Personal guidance without losing the work</h2>
        </div>
        <p>Roadmaps, recommendations, helper hints, quiz generation, recaps, and stuck detection.</p>
      </div>
      <RailViewport label="AI learning tools" className="ai-grid">
        {tools.map((tool) => (
          <article className="ai-card" key={tool.id}>
            <h3>{tool.title}</h3>
            <p>{tool.description}</p>
            <button type="button">{tool.action}</button>
          </article>
        ))}
      </RailViewport>
    </section>
  );
}

export function CoursesCatalogClient() {
  const {data, isLoading} = useQuery({
    queryKey: queryKeys.coursesHub,
    queryFn: getCoursesHub
  });
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<CourseTrack | 'All'>('All');
  const [levelFilter, setLevelFilter] = useState<CourseLevel | 'All'>('All');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<CourseTrack>('Frontend');
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState('css-battle-grid');
  const [statusMessage, setStatusMessage] = useState('');
  const previewCloseRef = useRef<HTMLButtonElement>(null);
  const previewDrawerRef = useRef<HTMLDivElement>(null);
  const previewTriggerRef = useRef<HTMLElement | null>(null);
  const savedIdsInitializedRef = useRef(false);

  const closePreview = useCallback(() => {
    setPreviewCourse(null);
    window.setTimeout(() => previewTriggerRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (!previewCourse) return;

    previewCloseRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePreview();
        return;
      }

      if (event.key !== 'Tab' || !previewDrawerRef.current) return;
      const focusable = Array.from(
        previewDrawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closePreview, previewCourse]);

  useEffect(() => {
    if (!statusMessage) return;
    const timeout = window.setTimeout(() => setStatusMessage(''), 2400);
    return () => window.clearTimeout(timeout);
  }, [statusMessage]);

  const initializedSavedIds = useMemo(() => {
    if (!data) return savedIds;
    return savedIdsInitializedRef.current ? savedIds : new Set(data.profile.savedCourseIds);
  }, [data, savedIds]);

  const searchResults = useMemo(() => {
    if (!data) return [];
    const normalized = query.trim().toLowerCase();
    return data.rails
      .flatMap((rail) => rail.courses)
      .filter((course, index, all) => all.findIndex((item) => item.id === course.id) === index)
      .filter((course) => {
        const matchesQuery =
          normalized.length === 0 ||
          [course.title, course.description, course.track, course.category, ...(course.tags ?? [])]
            .join(' ')
            .toLowerCase()
            .includes(normalized);
        const matchesTrack = trackFilter === 'All' || course.track === trackFilter;
        const matchesLevel = levelFilter === 'All' || course.level === levelFilter;
        return matchesQuery && matchesTrack && matchesLevel;
      });
  }, [data, levelFilter, query, trackFilter]);

  if (isLoading || !data) {
    return (
      <section className="courses-hub courses-hub--loading">
        <div className="container">
          <p className="sm">MSC OI Learning Platform</p>
          <h1>Building your discovery feed...</h1>
        </div>
      </section>
    );
  }

  const toggleSave = (courseId: string) => {
    const next = new Set(savedIdsInitializedRef.current ? savedIds : data.profile.savedCourseIds);
    const course = data.rails.flatMap((rail) => rail.courses).find((item) => item.id === courseId);
    if (next.has(courseId)) {
      next.delete(courseId);
      setStatusMessage(`${course?.title ?? 'Course'} removed from saved courses.`);
    } else {
      next.add(courseId);
      setStatusMessage(`${course?.title ?? 'Course'} saved to your dashboard.`);
    }
    savedIdsInitializedRef.current = true;
    setSavedIds(next);
  };

  const openPreview = (course: Course) => {
    previewTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPreviewCourse(course);
  };

  const viewLinkedCourses = (track: CourseTrack) => {
    setTrackFilter(track);
    window.requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('course-catalog-search')?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  };

  return (
    <main className="courses-hub">
      <section className="courses-hero">
        <div className="container courses-hero__grid">
          <div className="courses-hero__intro">
            <span className="courses-page-index" aria-hidden="true">01 / Course system</span>
            <p className="sm">MSC OI Learning Platform</p>
            <h1>Discover. Learn. Compete. Build.</h1>
            <p className="lg">
              A dynamic learning hub for Frontend, Backend, UI/UX, Cybersecurity,
              and Game Development students.
            </p>
            <div className="courses-hero__actions">
              <Button href="#discovery" variant="cta">Explore feed</Button>
              <Button href="#arena" variant="light">Enter arena</Button>
            </div>
          </div>
          <aside className="profile-panel">
            <div className="profile-panel__label">
              <p className="sm">Personalization profile</p>
              <span aria-hidden="true">70 / 20 / 10</span>
            </div>
            <h3>{data.profile.primaryTrack} learner</h3>
            <p>Smart shuffle: 70% relevant / 20% adjacent / 10% exploration.</p>
            <div className="profile-panel__tags">
              {data.profile.interests.map((interest) => <span key={interest}>{interest}</span>)}
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="course-catalog-search-title" className="course-search container" id="course-catalog-search">
        <div className="course-search__header">
          <span aria-hidden="true">02</span>
          <div>
            <p className="sm">Browse the catalog</p>
            <h2 id="course-catalog-search-title">Find your next challenge</h2>
          </div>
        </div>
        <div className="course-search__field">
          <label htmlFor="course-search-input">Search courses, tracks, or skills</label>
          <div className="course-search__input-wrap">
            <input id="course-search-input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try React, CTF, Figma, API..." type="search" />
            {query ? <button aria-label="Clear course search" onClick={() => setQuery('')} type="button">Clear</button> : null}
          </div>
        </div>
        <fieldset className="filter-group filter-group--tracks">
          <legend>Track</legend>
          <div className="filter-row">
          <button aria-pressed={trackFilter === 'All'} className={trackFilter === 'All' ? 'is-active' : ''} onClick={() => setTrackFilter('All')} type="button">All tracks</button>
          {trackOptions.map((track) => (
            <button aria-pressed={trackFilter === track} className={trackFilter === track ? 'is-active' : ''} key={track} onClick={() => setTrackFilter(track)} type="button">{track}</button>
          ))}
          </div>
        </fieldset>
        <fieldset className="filter-group filter-group--levels">
          <legend>Level</legend>
          <div className="filter-row">
          <button aria-pressed={levelFilter === 'All'} className={levelFilter === 'All' ? 'is-active' : ''} onClick={() => setLevelFilter('All')} type="button">All levels</button>
          {levelOptions.map((level) => (
            <button aria-pressed={levelFilter === level} className={levelFilter === level ? 'is-active' : ''} key={level} onClick={() => setLevelFilter(level)} type="button">{level}</button>
          ))}
          </div>
        </fieldset>
        {(query || trackFilter !== 'All' || levelFilter !== 'All') ? (
          <div className="search-results">
            <p aria-live="polite" className="sm">{searchResults.length} matches</p>
            {searchResults.length ? <RailViewport label="Search results">
              {searchResults.map((course) => (
                <CourseCard
                  course={course}
                  key={course.id}
                  onPreview={openPreview}
                  onToggleSave={toggleSave}
                  saved={initializedSavedIds.has(course.id)}
                  variant="search"
                />
              ))}
            </RailViewport> : <div className="course-search__empty"><strong>No matching course yet.</strong><p>Clear a filter or try a broader skill such as React, API, design, or security.</p><button onClick={() => {setQuery(''); setTrackFilter('All'); setLevelFilter('All');}} type="button">Reset search</button></div>}
          </div>
        ) : null}
      </section>

      <div className="container discovery-stack" id="discovery">
        {data.rails.map((rail, index) => (
          <FeedRailSection
            key={rail.id}
            onPreview={openPreview}
            onToggleSave={toggleSave}
            rail={rail}
            savedIds={initializedSavedIds}
            sectionIndex={index + 2}
            priority={index === 0 ? 'featured' : index === 1 ? 'standard' : 'compact'}
          />
        ))}
      </div>

      <TrackEcosystems
        onSelectNode={setSelectedNode}
        onSelectTrack={setSelectedTrack}
        onViewLinkedCourses={viewLinkedCourses}
        selectedNode={selectedNode}
        selectedTrack={selectedTrack}
        tracks={data.tracks}
      />

      <div id="arena">
        <ArenaSection arena={data.arena} onSelectChallenge={setSelectedChallenge} selectedChallenge={selectedChallenge} />
      </div>

      <RoomsSection rooms={data.rooms} />
      <ProjectsSection projects={data.projects} />
      <AiLayerSection tools={data.aiTools} />

      {previewCourse ? (
        <>
        <div className="preview-backdrop" aria-hidden="true" onClick={closePreview} />
        <div className="preview-drawer" ref={previewDrawerRef} role="dialog" aria-modal="true" aria-labelledby="course-preview-title" aria-describedby="course-preview-description">
          <button aria-label="Close preview" onClick={closePreview} ref={previewCloseRef} type="button">Close</button>
          <p className="sm">{previewCourse.track} / {previewCourse.level}</p>
          <h2 id="course-preview-title">{previewCourse.title}</h2>
          <p id="course-preview-description">{previewCourse.description}</p>
          <div>
            {(previewCourse.outcomes ?? []).map((outcome) => <span key={outcome}>{outcome}</span>)}
          </div>
          <Button href={`/courses/${previewCourse.slug}`} variant="cta">Open course</Button>
        </div>
        </>
      ) : null}
      {statusMessage ? <div className="course-toast" aria-live="polite" role="status">{statusMessage}</div> : null}
    </main>
  );
}
