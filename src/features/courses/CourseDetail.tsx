'use client';

import {useEffect, useMemo, useState} from 'react';
import type {FormEvent} from 'react';
import Button from '@/components/Button/Button';
import type {Chapter, Course, Lecture} from './types';
import './CourseDetail.css';

type CourseLesson = {
  chapter: Chapter;
  chapterIndex: number;
  lecture: Lecture;
  lectureIndex: number;
};

const progressStorageKey = (slug: string) => `msc-oi:course-progress:${slug}`;

const getCourseLessons = (course: Course): CourseLesson[] =>
  course.chapters.flatMap((chapter, chapterIndex) =>
    chapter.lectures.map((lecture, lectureIndex) => ({chapter, chapterIndex, lecture, lectureIndex}))
  );

const getLectureHref = (course: Course, lesson: CourseLesson) =>
  `/courses/${course.slug}/chapters/${lesson.chapter.id}/lectures/${lesson.lecture.id}`;

const getSeedCompletedIds = (course: Course) =>
  new Set(
    getCourseLessons(course)
      .filter(({lecture}) => lecture.completed)
      .map(({lecture}) => lecture.id)
  );

const readStoredProgress = (course: Course) => {
  const completedIds = getSeedCompletedIds(course);
  if (typeof window === 'undefined') return completedIds;

  try {
    const stored = JSON.parse(window.localStorage.getItem(progressStorageKey(course.slug)) ?? '[]');
    if (Array.isArray(stored)) {
      stored.forEach((id) => {
        if (typeof id === 'string') completedIds.add(id);
      });
    }
  } catch {
    // Keep the server seed when an old local value cannot be parsed.
  }

  return completedIds;
};

function useCourseCompletion(course: Course) {
  const seedIds = useMemo(() => getSeedCompletedIds(course), [course]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(seedIds);

  useEffect(() => {
    setCompletedIds(readStoredProgress(course));
  }, [course]);

  const completeLecture = (lectureId: string) => {
    setCompletedIds((current) => {
      const next = new Set(current);
      next.add(lectureId);

      try {
        window.localStorage.setItem(progressStorageKey(course.slug), JSON.stringify(Array.from(next)));
      } catch {
        // The completion still remains available for this session.
      }

      return next;
    });
  };

  return {completedIds, completeLecture};
}

const formatDuration = (minutes = 0) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours}h ${remainder}m` : `${hours}h`;
};

const formatPlayback = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
};

export function CourseDetail({course}: {course: Course}) {
  const lessons = useMemo(() => getCourseLessons(course), [course]);
  const {completedIds} = useCourseCompletion(course);
  const completedCount = lessons.filter(({lecture}) => completedIds.has(lecture.id)).length;
  const progress = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;
  const resumeLesson = lessons.find(({lecture}) => !completedIds.has(lecture.id)) ?? lessons[0];
  const allComplete = lessons.length > 0 && completedCount === lessons.length;

  return (
    <section className="app-shell course-detail-shell">
      <div className="container">
        <div className="course-detail-layout">
          <div className="course-detail-summary">
            <div className="course-detail-intro">
              <span className="course-detail-index" aria-hidden="true">01 / Course brief</span>
              <p className="sm">{course.track} / {course.level}</p>
              <h1>{course.title}</h1>
            </div>

            <aside className="course-progress-summary" aria-label="Course progress summary">
              <div className="course-progress-summary__value">
                <strong>{progress}%</strong>
                <span>{completedCount} of {lessons.length} lectures complete</span>
              </div>
              <div
                aria-label={`${progress}% course progress`}
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={progress}
                className="progress-track"
                role="progressbar"
              >
                <span style={{width: `${progress}%`}} />
              </div>
              <div className="course-detail-actions">
                {resumeLesson ? (
                  <Button href={getLectureHref(course, resumeLesson)} variant="cta">
                    {allComplete ? 'Review course' : 'Resume next lesson'}
                  </Button>
                ) : null}
                <Button href="/game" variant="secondary">Practice track</Button>
              </div>
            </aside>

            <p className="lg course-detail-description">{course.description}</p>

            <dl className="course-detail-meta">
              <div><dt>Mentor</dt><dd>{course.instructor ?? 'MSC OI mentor'}</dd></div>
              <div><dt>Duration</dt><dd>{formatDuration(course.durationMinutes)}</dd></div>
              <div><dt>Learners</dt><dd>{course.enrolledCount?.toLocaleString() ?? 'New'}</dd></div>
              <div><dt>Rating</dt><dd>{course.rating ?? 4.7}</dd></div>
            </dl>

            <div className="course-detail-chip-grid" aria-label="Course tags">
              {(course.tags ?? []).map((tag) => <span key={tag}>{tag}</span>)}
            </div>

            <article className="course-detail-outcomes">
              <p className="sm">What you will ship</p>
              <ol>
                {(course.outcomes ?? []).map((outcome, index) => <li key={outcome}><span>{String(index + 1).padStart(2, '0')}</span>{outcome}</li>)}
              </ol>
            </article>
          </div>

          <div className="course-chapters" id="chapters">
            <div className="course-learning-path-header">
              <span aria-hidden="true">02 / Learning path</span>
              <div>
                <p className="sm">Course structure</p>
                <h2>Build through the path</h2>
              </div>
              <p>{course.chapters.length} chapters / {lessons.length} lectures</p>
            </div>
            {course.chapters.map((chapter, chapterIndex) => {
              const chapterCompleted = chapter.lectures.filter((lecture) => completedIds.has(lecture.id)).length;

              return (
                <article className="app-panel course-chapter-card" key={chapter.id}>
                  <header className="course-chapter-header">
                    <span>{String(chapterIndex + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="sm">Chapter {chapterIndex + 1}</p>
                      <h3>{chapter.title}</h3>
                    </div>
                    <small>{chapterCompleted} / {chapter.lectures.length} complete</small>
                  </header>
                  <div className="course-lesson-list">
                    {chapter.lectures.map((lecture, lectureIndex) => {
                      const lesson = lessons.find((entry) => entry.lecture.id === lecture.id);
                      const isCompleted = completedIds.has(lecture.id);
                      const isCurrent = resumeLesson?.lecture.id === lecture.id && !allComplete;

                      return lesson ? (
                        <a
                          aria-current={isCurrent ? 'step' : undefined}
                          className={`app-list-row course-lesson-row ${isCurrent ? 'is-current' : ''}`}
                          href={getLectureHref(course, lesson)}
                          key={lecture.id}
                        >
                          <span className="course-lesson-index">{String(lectureIndex + 1).padStart(2, '0')}</span>
                          <div>
                            <p>{lecture.title}</p>
                            <p className="sm">{lecture.type} / {formatDuration(lecture.durationMinutes)}</p>
                          </div>
                          <p className={`badge ${isCompleted ? 'badge--active' : isCurrent ? 'badge--accent' : 'badge--brand'}`}>
                            {isCompleted ? 'Done' : isCurrent ? 'Continue' : 'Start'}
                          </p>
                        </a>
                      ) : null;
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LectureWorkspace({
  course,
  chapter,
  lecture
}: {
  course: Course;
  chapter: Chapter;
  lecture: Lecture;
}) {
  const lessons = useMemo(() => getCourseLessons(course), [course]);
  const currentIndex = lessons.findIndex((entry) => entry.lecture.id === lecture.id);
  const previousLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;
  const {completedIds, completeLecture} = useCourseCompletion(course);
  const isComplete = completedIds.has(lecture.id);
  const completedCount = lessons.filter((entry) => completedIds.has(entry.lecture.id)).length;
  const courseProgress = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;
  const content = lecture.content;
  const practice = content?.practice ?? [];
  const questions = content?.quiz ?? [];
  const totalSeconds = Math.max(lecture.durationMinutes * 60, 1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSeconds, setPlaybackSeconds] = useState(isComplete ? totalSeconds : 0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [checkedPractice, setCheckedPractice] = useState<Set<number>>(
    () => isComplete ? new Set(practice.map((_, index) => index)) : new Set()
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizPassed, setQuizPassed] = useState(isComplete);
  const [completionMessage, setCompletionMessage] = useState('');

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setPlaybackSeconds((current) =>
        Math.min(totalSeconds, current + Math.max(5, Math.ceil(totalSeconds / 120)))
      );
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, totalSeconds]);

  useEffect(() => {
    if (playbackSeconds >= totalSeconds) setIsPlaying(false);
  }, [playbackSeconds, totalSeconds]);

  const markComplete = (message = 'Lesson complete. Your course progress is saved on this device.') => {
    completeLecture(lecture.id);
    setCompletionMessage(message);
  };

  const handleQuizSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const passed = questions.length > 0 && questions.every((question) => answers[question.id] === question.correctOptionId);
    setQuizSubmitted(true);
    setQuizPassed(passed);

    if (passed) {
      markComplete('Quiz passed. The lesson is complete and the next lesson is ready.');
    } else {
      setCompletionMessage('Not quite yet. Review the feedback and try the checkpoint again.');
    }
  };

  const articleReady = practice.length === 0 || checkedPractice.size === practice.length;
  const canComplete = lecture.type === 'video' || (lecture.type === 'article' && articleReady) || (lecture.type === 'quiz' && quizPassed);
  const playbackPercent = Math.round((playbackSeconds / totalSeconds) * 100);
  const allQuestionsAnswered = questions.length > 0 && questions.every((question) => answers[question.id]);

  return (
    <section className="app-shell lecture-shell">
      <div className="container lecture-layout">
        <div className="lecture-context">
          <div className="lecture-back-link"><Button href={`/courses/${course.slug}`}>Back to course</Button></div>
          <span className="lecture-index" aria-hidden="true">Lesson {currentIndex + 1} / {lessons.length}</span>
          <p className="sm">{course.title} / {chapter.title}</p>
          <h1>{lecture.title}</h1>
          <p className="lg">{content?.summary ?? 'Complete the lesson workspace and capture evidence for review.'}</p>
          <dl className="lecture-meta">
            <div><dt>Format</dt><dd>{lecture.type}</dd></div>
            <div><dt>Duration</dt><dd>{formatDuration(lecture.durationMinutes)}</dd></div>
            <div><dt>Status</dt><dd>{isComplete ? 'Completed' : 'In progress'}</dd></div>
          </dl>
          <div className="lecture-course-progress">
            <div>
              <span>Course progress</span>
              <strong>{courseProgress}%</strong>
            </div>
            <div
              aria-label={`${courseProgress}% course progress`}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={courseProgress}
              className="progress-track"
              role="progressbar"
            >
              <span style={{width: `${courseProgress}%`}} />
            </div>
          </div>
        </div>

        <div>
          <article className={`lecture-workspace lecture-workspace--${lecture.type}`}>
            <div className="lecture-workspace-header">
              <p className="sm">Lesson workspace</p>
              <span>{formatDuration(lecture.durationMinutes)}</span>
            </div>

            {lecture.type === 'video' ? (
              <>
                <div className={`lecture-video-frame ${isPlaying ? 'is-playing' : ''}`}>
                  <div>
                    <span aria-hidden="true">Interactive briefing / {playbackPercent}% watched</span>
                    <h3>{lecture.title}</h3>
                    <p>{content?.summary}</p>
                  </div>
                </div>
                <div className="lecture-player-controls" aria-label="Video briefing controls">
                  <button
                    aria-label={isPlaying ? 'Pause briefing' : 'Play briefing'}
                    aria-pressed={isPlaying}
                    onClick={() => setIsPlaying((current) => !current)}
                    type="button"
                  >
                    {isPlaying ? 'Pause' : playbackSeconds ? 'Continue' : 'Play'}
                  </button>
                  <label>
                    <span className="lecture-sr-only">Briefing position</span>
                    <input
                      aria-valuetext={`${formatPlayback(playbackSeconds)} of ${formatPlayback(totalSeconds)}`}
                      max={totalSeconds}
                      min={0}
                      onChange={(event) => setPlaybackSeconds(Number(event.target.value))}
                      type="range"
                      value={playbackSeconds}
                    />
                  </label>
                  <span>{formatPlayback(playbackSeconds)} / {formatPlayback(totalSeconds)}</span>
                </div>
                <div className="lecture-objectives">
                  <p className="sm">Briefing objectives</p>
                  <ol>
                    {(content?.objectives ?? []).map((objective, index) => (
                      <li key={objective}><span>{String(index + 1).padStart(2, '0')}</span>{objective}</li>
                    ))}
                  </ol>
                </div>
                <button
                  aria-expanded={showTranscript}
                  className="lecture-transcript-toggle"
                  onClick={() => setShowTranscript((current) => !current)}
                  type="button"
                >
                  {showTranscript ? 'Hide transcript' : 'Read transcript'}
                </button>
                {showTranscript ? (
                  <div className="lecture-transcript">
                    {(content?.transcript ?? []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                ) : null}
                <div className="lecture-action-notes">
                  {practice.map((item, index) => (
                    <p key={item}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{index === 0 ? 'Practice:' : index === 1 ? 'Verify:' : 'Reflect:'}</strong>
                      {item}
                    </p>
                  ))}
                </div>
              </>
            ) : null}

            {lecture.type === 'article' ? (
              <div className="lecture-article">
                <h3>{lecture.title}</h3>
                <p>{content?.summary}</p>
                <div className="lecture-article-sections">
                  {(content?.sections ?? []).map((section, index) => (
                    <section key={section.title}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h4>{section.title}</h4>
                        <p>{section.body}</p>
                      </div>
                    </section>
                  ))}
                </div>
                <fieldset className="lecture-checklist">
                  <legend>Practice checklist</legend>
                  {practice.map((item, index) => (
                    <label key={item}>
                      <input
                        checked={checkedPractice.has(index)}
                        onChange={() => {
                          setCheckedPractice((current) => {
                            const next = new Set(current);
                            if (next.has(index)) next.delete(index);
                            else next.add(index);
                            return next;
                          });
                        }}
                        type="checkbox"
                      />
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {item}
                    </label>
                  ))}
                </fieldset>
              </div>
            ) : null}

            {lecture.type === 'quiz' ? (
              <form className="lecture-quiz" onSubmit={handleQuizSubmit}>
                <h3>{lecture.title}</h3>
                <p className="lecture-quiz-intro">Answer every checkpoint. Passing the quiz completes this lesson.</p>
                {questions.map((question, index) => {
                  const isCorrect = answers[question.id] === question.correctOptionId;

                  return (
                    <fieldset className="lecture-quiz-question" key={question.id}>
                      <legend><span>{String(index + 1).padStart(2, '0')}</span>{question.prompt}</legend>
                      <div className="lecture-quiz-options">
                        {question.options.map((option) => (
                          <label key={option.id}>
                            <input
                              checked={answers[question.id] === option.id}
                              name={question.id}
                              onChange={() => setAnswers((current) => ({...current, [question.id]: option.id}))}
                              type="radio"
                              value={option.id}
                            />
                            <span>{option.label}</span>
                          </label>
                        ))}
                      </div>
                      {quizSubmitted ? (
                        <p className={`lecture-quiz-feedback ${isCorrect ? 'is-correct' : 'is-incorrect'}`} role="status">
                          <strong>{isCorrect ? 'Correct.' : 'Try again.'}</strong> {question.explanation}
                        </p>
                      ) : null}
                    </fieldset>
                  );
                })}
                <button className="lecture-quiz-submit" disabled={!allQuestionsAnswered} type="submit">
                  {quizSubmitted ? 'Check answers again' : 'Check answers'}
                </button>
              </form>
            ) : null}
          </article>

          <footer className="lecture-footer-nav" aria-label="Lesson navigation">
            <div className="lecture-footer-progress">
              <span>Lesson {currentIndex + 1} of {lessons.length}</span>
              <strong>{isComplete ? 'Completed' : 'In progress'}</strong>
            </div>
            <div className="lecture-footer-actions">
              {previousLesson ? (
                <a href={getLectureHref(course, previousLesson)}>
                  <span>Previous</span>
                  <strong>{previousLesson.lecture.title}</strong>
                </a>
              ) : <span className="lecture-nav-placeholder">First lesson</span>}
              <button
                disabled={isComplete || !canComplete}
                onClick={() => markComplete()}
                type="button"
              >
                {isComplete
                  ? 'Lesson completed'
                  : lecture.type === 'article' && !articleReady
                    ? 'Finish checklist'
                    : lecture.type === 'quiz' && !quizPassed
                      ? 'Pass quiz to complete'
                      : 'Complete lesson'}
              </button>
              {nextLesson ? (
                <a href={getLectureHref(course, nextLesson)}>
                  <span>Next</span>
                  <strong>{nextLesson.lecture.title}</strong>
                </a>
              ) : (
                <a href={`/courses/${course.slug}`}>
                  <span>Finished path</span>
                  <strong>Course summary</strong>
                </a>
              )}
            </div>
            <p aria-live="polite" className="lecture-completion-message">{completionMessage}</p>
          </footer>
        </div>
      </div>
    </section>
  );
}
