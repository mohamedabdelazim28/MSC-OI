'use client';

import {useQuery} from '@tanstack/react-query';
import Image from 'next/image';
import type {CSSProperties} from 'react';
import Button from '@/components/Button/Button';
import {getDashboardSummary} from '@/lib/api';
import {queryKeys} from '@/lib/queryKeys';
import './Dashboard.css';

type ProgressStyle = CSSProperties & {'--goal-progress': string};

export function DashboardClient() {
  const {data, isError, isLoading, refetch} = useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: getDashboardSummary
  });

  if (isLoading) {
    return (
      <section aria-busy="true" aria-label="Loading dashboard" className="app-shell dashboard-shell dashboard-shell--loading">
        <div className="container dashboard-loading-grid">
          <div className="dashboard-skeleton dashboard-skeleton--hero"><span /><span /><span /></div>
          <div className="dashboard-skeleton dashboard-skeleton--wide"><span /><span /><span /><span /></div>
          <div className="dashboard-skeleton dashboard-skeleton--side"><span /><span /><span /></div>
        </div>
      </section>
    );
  }

  if (isError || !data) {
    return (
      <section className="app-shell dashboard-shell dashboard-shell--state">
        <div className="container dashboard-state-card">
          <span className="dashboard-page-index">Signal / 503</span>
          <p className="sm">Dashboard unavailable</p>
          <h1>Progress signal paused</h1>
          <p className="lg">Your learning data is safe. Retry the member feed to reconnect this view.</p>
          <button onClick={() => void refetch()} type="button">Retry dashboard</button>
        </div>
      </section>
    );
  }

  const goalPercent = Math.min(
    100,
    Math.round((data.weeklyGoal.completedSessions / data.weeklyGoal.targetSessions) * 100)
  );
  const rankPercent = Math.min(
    100,
    Math.round((data.gameProfile.rp / data.rankProgress.nextRankRp) * 100)
  );
  const rpRemaining = Math.max(0, data.rankProgress.nextRankRp - data.gameProfile.rp);
  const firstName = data.learner.name.split(' ')[0];

  return (
    <section className="app-shell dashboard-shell">
      <div className="container">
        <header className="dashboard-header">
          <span className="dashboard-page-index" aria-hidden="true">01 / Member system</span>

          <div className="dashboard-welcome">
            <p className="sm">Authenticated / {data.learner.memberId}</p>
            <h1>Welcome back <span>{firstName}</span></h1>
            <p className="lg">Your next lesson, weekly target, ranked position, and community schedule are ready in one focused view.</p>
          </div>

          <aside aria-label="Learner identity and weekly goal" className="dashboard-member-card">
            <div className="dashboard-member-identity">
              <div aria-hidden="true" className="dashboard-member-avatar">{data.learner.initials}</div>
              <div>
                <span>Active member</span>
                <strong>{data.learner.name}</strong>
                <p>{data.learner.primaryTrack} / {data.learner.cohort}</p>
              </div>
              <span className="dashboard-member-streak"><b>{data.learner.streakDays}</b> day streak</span>
            </div>

            <div className="dashboard-goal-block">
              <div
                aria-label={`${data.weeklyGoal.completedSessions} of ${data.weeklyGoal.targetSessions} weekly sessions complete`}
                aria-valuemax={data.weeklyGoal.targetSessions}
                aria-valuemin={0}
                aria-valuenow={data.weeklyGoal.completedSessions}
                className="dashboard-goal-ring"
                role="progressbar"
                style={{'--goal-progress': `${goalPercent}%`} as ProgressStyle}
              >
                <strong>{data.weeklyGoal.completedSessions}/{data.weeklyGoal.targetSessions}</strong>
                <span>sessions</span>
              </div>
              <div className="dashboard-goal-copy">
                <span>Weekly learning goal</span>
                <strong>{goalPercent}% complete</strong>
                <p>{data.weeklyGoal.minutesLearned} focused minutes logged this week.</p>
              </div>
            </div>

            <div aria-label="Weekly learning activity" className="dashboard-week-strip">
              {data.weeklyGoal.days.map((day, index) => (
                <span
                  aria-label={`${day.label}, ${day.state}`}
                  data-state={day.state}
                  key={`${day.label}-${index}`}
                >
                  {day.label}
                </span>
              ))}
            </div>
          </aside>
        </header>

        <div className="dashboard-primary-grid">
          <section className="dashboard-learning-panel">
            <div className="dashboard-section-heading">
              <span aria-hidden="true">02</span>
              <div><p className="sm">Continue learning</p><h2>Current work</h2></div>
              <p>{data.continueLearning.length} active courses</p>
            </div>

            <div className="dashboard-course-list">
              {data.continueLearning.length ? data.continueLearning.map((course, index) => (
                <article className="dashboard-course-card" data-course-variant={index === 0 ? 'featured' : 'compact'} key={course.id}>
                  <span className="dashboard-course-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div className="dashboard-course-image">
                    <Image
                      alt=""
                      fill
                      sizes={index === 0 ? '(max-width: 700px) 100vw, 360px' : '(max-width: 700px) 88px, 180px'}
                      src={course.image ?? '/showreel/showreel-frame-1.jpg'}
                    />
                    <span>{course.track}</span>
                  </div>
                  <div className="dashboard-course-copy">
                    <div className="dashboard-course-tags"><span>{course.level}</span><span>{course.category ?? 'Learning path'}</span></div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="dashboard-next-lesson">
                      <span>Next / {course.nextLessonType}</span>
                      <strong>{course.nextLesson}</strong>
                      <small>{course.nextLessonMinutes} min</small>
                    </div>
                  </div>
                  <div className="dashboard-progress-label">
                    <span>Course progress</span>
                    <strong>{course.progress}%</strong>
                  </div>
                  <div aria-label={`${course.progress}% course progress`} aria-valuemax={100} aria-valuemin={0} aria-valuenow={course.progress} className="progress-track" role="progressbar">
                    <span style={{width: `${course.progress}%`}} />
                  </div>
                  <div className="dashboard-course-action">
                    <Button href={`/courses/${course.slug}`}>Resume learning</Button>
                  </div>
                </article>
              )) : (
                <div className="dashboard-empty-card">
                  <p className="sm">Learning queue clear</p>
                  <h3>Choose your next track</h3>
                  <p>Start a course to pin progress and next lessons here.</p>
                  <Button href="/courses">Browse courses</Button>
                </div>
              )}
            </div>
          </section>

          <aside className="dashboard-game-panel">
            <div className="dashboard-game-heading">
              <p className="sm">Ranked profile</p>
              <span>{data.rankProgress.season}</span>
            </div>

            <div className="dashboard-rank-identity">
              <div aria-hidden="true" className="dashboard-rank-emblem"><span>{data.gameProfile.rank.slice(0, 1)}</span></div>
              <div><span>Current rank</span><h3>{data.gameProfile.rank}</h3></div>
            </div>

            <div className="dashboard-season-position">
              <span>Season position</span>
              <strong>#{data.rankProgress.position}</strong>
              <p>of {data.rankProgress.memberCount} members / {data.rankProgress.percentileLabel}</p>
            </div>

            <div className="dashboard-rank-progress">
              <div><span>{data.gameProfile.rp.toLocaleString()} RP</span><span>{data.rankProgress.nextRank} at {data.rankProgress.nextRankRp.toLocaleString()}</span></div>
              <div aria-label={`${rankPercent}% progress to ${data.rankProgress.nextRank}`} aria-valuemax={data.rankProgress.nextRankRp} aria-valuemin={0} aria-valuenow={data.gameProfile.rp} role="progressbar">
                <span style={{width: `${rankPercent}%`}} />
              </div>
              <p>{rpRemaining} RP to promotion</p>
            </div>

            <div className="dashboard-stat-grid">
              <div><span>01 / XP</span><strong>{data.gameProfile.xp.toLocaleString()}</strong></div>
              <div><span>02 / RP</span><strong>{data.gameProfile.rp.toLocaleString()}</strong></div>
              <div><span>03 / Wins</span><strong>{data.gameProfile.wins}</strong></div>
              <div><span>04 / Accuracy</span><strong>{data.gameProfile.accuracy}%</strong></div>
            </div>
            <Button href="/game" variant="cta">Enter challenge arena</Button>
          </aside>
        </div>

        <section className="dashboard-signal-section">
          <div className="dashboard-section-heading dashboard-section-heading--signals">
            <span aria-hidden="true">03</span>
            <div><p className="sm">Member signals</p><h2>This week</h2></div>
            <p>Learning / arena / community</p>
          </div>

          <div className="dashboard-signal-grid">
            <section className="dashboard-signal-panel dashboard-matches-panel">
              <header><div><p className="sm">Ranked history</p><h3>Recent matches</h3></div><span>{data.recentMatches.length} results</span></header>
              <div className="dashboard-match-list" role="list">
                {data.recentMatches.map((match) => (
                  <article className="dashboard-match-row" key={match.id} role="listitem">
                    <span className="dashboard-match-result" data-result={match.result.toLowerCase()}>{match.result === 'Win' ? 'W' : 'L'}<small>{match.result}</small></span>
                    <div><strong>{match.title}</strong><span>{match.track} / {match.playedAt}</span></div>
                    <div><strong>{match.score}</strong><span>{match.accuracy}% accuracy</span></div>
                    <strong className="dashboard-rp-delta" data-result={match.result.toLowerCase()}>{match.rpDelta > 0 ? '+' : ''}{match.rpDelta} RP</strong>
                  </article>
                ))}
              </div>
            </section>

            <section className="dashboard-signal-panel dashboard-community-panel">
              <header><div><p className="sm">Community pulse</p><h3>Activity</h3></div><span>Updated now</span></header>
              <div className="dashboard-activity-list">
                {data.communitySignals.map((signal) => (
                  <article className="dashboard-activity-row" key={signal.id}>
                    <span aria-hidden="true">{signal.code}</span>
                    <div><small>{signal.label}</small><strong>{signal.title}</strong><p>{signal.description}</p><time>{signal.timestamp}</time></div>
                  </article>
                ))}
              </div>
            </section>

            <section className="dashboard-signal-panel dashboard-schedule-panel">
              <header><div><p className="sm">Club schedule</p><h3>Up next</h3></div><span>Cairo time</span></header>
              <div className="dashboard-schedule-list">
                {data.schedule.map((item) => (
                  <article className="dashboard-schedule-row" key={item.id}>
                    <div><span>{item.day}</span><strong>{item.date}</strong></div>
                    <div><small>{item.type}</small><strong>{item.title}</strong><time>{item.time}</time></div>
                  </article>
                ))}
              </div>
              <Button href="/courses">Open community hub</Button>
            </section>
          </div>
        </section>
      </div>
    </section>
  );
}
