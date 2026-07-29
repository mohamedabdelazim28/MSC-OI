'use client';

import {useEffect, useMemo, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useQuery} from '@tanstack/react-query';
import Button from '@/components/Button/Button';
import {getGameOverview} from '@/lib/api';
import {queryKeys} from '@/lib/queryKeys';
import type {
  GameMode,
  GameQuestion,
  GameState,
  GameTrack,
  RankDefinition,
  RunFormatId
} from './types';
import './GameOverview.css';

type AnswerRecord = {
  questionId: string;
  correct: boolean;
  xp: number;
  responseMs: number;
};

type LeaderboardScope = 'Overall' | 'My track';
type CompletionReason = 'finished' | 'timeout';

const trackSlugMap: Record<string, GameTrack> = {
  frontend: 'Frontend',
  backend: 'Backend',
  'game-dev': 'Game Dev',
  'ui-ux': 'UI/UX',
  mobile: 'Mobile',
  'cyber-security': 'Cyber Security'
};

function getInitialTrack(searchTrack: string | null): GameTrack {
  return searchTrack && trackSlugMap[searchTrack] ? trackSlugMap[searchTrack] : 'Frontend';
}

function buildDeck(questions: GameQuestion[], track: GameTrack, questionCount: number) {
  return questions.filter((question) => question.track === track).slice(0, questionCount);
}

function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatSigned(value: number) {
  if (value > 0) return `+${value}`;
  if (value < 0) return `${value}`;
  return '0';
}

function trailingStreak(answers: AnswerRecord[]) {
  let streak = 0;
  for (let index = answers.length - 1; index >= 0; index -= 1) {
    if (!answers[index].correct) break;
    streak += 1;
  }
  return streak;
}

function getRankProgress(rp: number, rankDefinitions: RankDefinition[]) {
  const fallbackIndex = Math.max(0, rankDefinitions.length - 1);
  const index = rankDefinitions.findIndex((definition) =>
    rp >= definition.minRp && (definition.maxRp === null || rp <= definition.maxRp)
  );
  const activeIndex = index >= 0 ? index : fallbackIndex;
  const definition = rankDefinitions[activeIndex];
  const range = definition?.maxRp === null ? 1 : (definition?.maxRp ?? 0) + 1 - (definition?.minRp ?? 0);
  const progress = definition?.maxRp === null
    ? 100
    : Math.min(100, Math.max(0, ((rp - (definition?.minRp ?? 0)) / Math.max(range, 1)) * 100));

  return {activeIndex, definition, progress};
}

function formatMatchDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    timeZone: 'UTC'
  }).format(new Date(value));
}

export function GameOverviewClient() {
  const searchParams = useSearchParams();
  const {data, isLoading} = useQuery({
    queryKey: queryKeys.gameOverview,
    queryFn: getGameOverview
  });

  const [track, setTrack] = useState<GameTrack>(() => getInitialTrack(searchParams.get('track')));
  const [mode, setMode] = useState<GameMode>('Ranked');
  const [formatId, setFormatId] = useState<RunFormatId>('standard');
  const [state, setState] = useState<GameState>('setup');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [countdown, setCountdown] = useState(3);
  const [runEndsAt, setRunEndsAt] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(5 * 60);
  const [questionStartedAt, setQuestionStartedAt] = useState<number | null>(null);
  const [completionReason, setCompletionReason] = useState<CompletionReason>('finished');
  const [leaderboardScope, setLeaderboardScope] = useState<LeaderboardScope>('Overall');
  const [leaderboardFormat, setLeaderboardFormat] = useState<'all' | RunFormatId>('all');

  const selectedFormat = useMemo(
    () => data?.runFormats.find((format) => format.id === formatId) ?? data?.runFormats[0],
    [data?.runFormats, formatId]
  );
  const deck = useMemo(
    () => buildDeck(data?.questions ?? [], track, selectedFormat?.questionCount ?? 4),
    [data?.questions, selectedFormat?.questionCount, track]
  );
  const activeQuestion = deck[questionIndex];
  const correctCount = answers.filter((answer) => answer.correct).length;
  const liveStreak = trailingStreak(answers);
  const totalSeconds = (selectedFormat?.minutes ?? 5) * 60;
  const earnedXp = Math.round(answers.reduce(
    (total, answer) => total + (answer.correct ? answer.xp * (selectedFormat?.xpMultiplier ?? 1) : 20),
    0
  ));
  const accuracy = answers.length ? Math.round((correctCount / answers.length) * 100) : 0;
  const performanceRp = selectedFormat
    ? Math.round(((correctCount / Math.max(deck.length, 1)) - 0.5) * selectedFormat.rankedStake * 2)
    : 0;
  const speedBonus = selectedFormat && completionReason === 'finished'
    ? Math.round((remainingSeconds / Math.max(totalSeconds, 1)) * selectedFormat.rankedStake * 0.35)
    : 0;
  const streakBonus = Math.max(0, liveStreak - 1) * 3;
  const earnedRp = mode === 'Ranked' ? performanceRp + speedBonus + streakBonus : 0;
  const progress = deck.length
    ? ((questionIndex + (selectedAnswer === null ? 0 : 1)) / deck.length) * 100
    : 0;
  const fastestResponse = answers.length
    ? Math.min(...answers.map((answer) => answer.responseMs)) / 1000
    : 0;

  const profileRank = useMemo(
    () => getRankProgress(data?.profile.rp ?? 0, data?.rankDefinitions ?? []),
    [data?.profile.rp, data?.rankDefinitions]
  );
  const projectedRank = useMemo(
    () => getRankProgress((data?.profile.rp ?? 0) + earnedRp, data?.rankDefinitions ?? []),
    [data?.profile.rp, data?.rankDefinitions, earnedRp]
  );
  const nextRank = data?.rankDefinitions[profileRank.activeIndex + 1];
  const seasonDaysRemaining = data
    ? Math.max(0, Math.ceil((new Date(data.season.endsAt).getTime() - Date.now()) / 86_400_000))
    : 0;
  const filteredLeaderboard = useMemo(() => {
    if (!data) return [];
    return data.leaderboards
      .filter((entry) => leaderboardScope === 'Overall' || entry.track === data.profile.primaryTrack)
      .filter((entry) => leaderboardFormat === 'all' || entry.runFormat === leaderboardFormat)
      .sort((a, b) => a.position - b.position);
  }, [data, leaderboardFormat, leaderboardScope]);
  const currentUserEntry = data?.leaderboards.find((entry) => entry.isCurrentUser);

  useEffect(() => {
    if (state !== 'queueing') return;
    const queueTimer = window.setTimeout(() => {
      setCountdown(3);
      setState('countdown');
    }, mode === 'Ranked' ? 900 : 500);

    return () => window.clearTimeout(queueTimer);
  }, [mode, state]);

  useEffect(() => {
    if (state !== 'countdown') return;

    if (countdown <= 0) {
      const duration = (selectedFormat?.minutes ?? 5) * 60;
      const now = Date.now();
      setRemainingSeconds(duration);
      setRunEndsAt(now + duration * 1000);
      setQuestionStartedAt(now);
      setState('playing');
      return;
    }

    const countdownTimer = window.setTimeout(() => {
      setCountdown((current) => current - 1);
    }, 1000);

    return () => window.clearTimeout(countdownTimer);
  }, [countdown, selectedFormat?.minutes, state]);

  useEffect(() => {
    if (state !== 'playing' || runEndsAt === null) return;

    const updateTimer = () => {
      const nextRemaining = Math.max(0, Math.ceil((runEndsAt - Date.now()) / 1000));
      setRemainingSeconds(nextRemaining);
      if (nextRemaining <= 0) {
        setCompletionReason('timeout');
        setState('complete');
      }
    };

    updateTimer();
    const interval = window.setInterval(updateTimer, 250);
    return () => window.clearInterval(interval);
  }, [runEndsAt, state]);

  const resetRun = () => {
    setState('setup');
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setCountdown(3);
    setRunEndsAt(null);
    setRemainingSeconds((selectedFormat?.minutes ?? 5) * 60);
    setQuestionStartedAt(null);
    setCompletionReason('finished');
  };

  const startMatch = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setRunEndsAt(null);
    setRemainingSeconds((selectedFormat?.minutes ?? 5) * 60);
    setCompletionReason('finished');
    setState('queueing');
  };

  const submitAnswer = (answerIndex: number) => {
    if (!activeQuestion || selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setAnswers((current) => [
      ...current,
      {
        questionId: activeQuestion.id,
        correct: answerIndex === activeQuestion.answerIndex,
        xp: activeQuestion.xp,
        responseMs: Math.max(0, Date.now() - (questionStartedAt ?? Date.now()))
      }
    ]);
  };

  const nextQuestion = () => {
    if (questionIndex >= deck.length - 1) {
      setCompletionReason('finished');
      setState('complete');
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
    setQuestionStartedAt(Date.now());
  };

  if (isLoading || !data || !selectedFormat) {
    return (
      <section aria-busy="true" className="game-shell game-shell--loading">
        <div className="container">
          <div className="game-loading-card">
            <span />
            <span />
            <span />
            <p>Loading ranked arena...</p>
          </div>
        </div>
      </section>
    );
  }

  const arenaTitle = state === 'queueing'
    ? mode === 'Ranked' ? 'Matchmaking' : 'Preparing'
    : state === 'countdown'
      ? 'Get ready'
      : state === 'complete'
        ? completionReason === 'timeout' ? 'Time called' : 'Run complete'
        : state === 'playing'
          ? activeQuestion?.difficulty ?? 'Live run'
          : 'Ready room';
  const projectedRp = Math.max(0, data.profile.rp + earnedRp);
  const promoted = projectedRank.activeIndex > profileRank.activeIndex;

  return (
    <section className={`game-shell game-shell--${state}`} data-game-state={state}>
      <div className="container">
        <header className="game-hero">
          <div className="game-hero-copy" data-outline="RANKED">
            <div className="game-season-kicker">
              <span className="game-live-dot" aria-hidden="true" />
              <p className="sm">Season {String(data.season.number).padStart(2, '0')} / {data.season.name}</p>
            </div>
            <h1>Challenge arena</h1>
            <p className="lg">Choose a technical track, lock a run format, and convert accurate solves into visible season progress.</p>
            <div className="game-season-meta" aria-label="Current ranked season">
              <span><strong>{seasonDaysRemaining}</strong> days left</span>
              <span><strong>{data.season.participants.toLocaleString()}</strong> challengers</span>
              <span><strong>{data.season.status}</strong> season</span>
            </div>
          </div>

          <article className="game-profile-card">
            <div className="game-profile-heading">
              <div><p className="sm">Ranked identity</p><span>{data.profile.name} / {data.profile.handle}</span></div>
              <div aria-label={`${data.profile.rank} ${data.profile.division}`} className="game-rank-mark"><span>{profileRank.definition?.mark ?? 'R'}</span></div>
            </div>
            <h3>{data.profile.rank} <span>{data.profile.division}</span></h3>
            <div className="game-rank-progress-copy"><span>Division progress</span><strong>{data.profile.rp.toLocaleString()} RP</strong></div>
            <div aria-label={`${Math.round(profileRank.progress)} percent through ${data.profile.rank}`} aria-valuemax={100} aria-valuemin={0} aria-valuenow={Math.round(profileRank.progress)} className="game-rank-progress" role="progressbar"><span style={{width: `${profileRank.progress}%`}} /></div>
            <p className="game-rank-next">{nextRank ? `${Math.max(0, nextRank.minRp - data.profile.rp)} RP to ${nextRank.rank}` : 'Top rank secured'}</p>
            <div className="game-stat-grid">
              <span>Season pos. <strong>#{data.profile.leaderboardPosition}</strong></span>
              <span>Record <strong>{data.profile.wins}-{data.profile.losses}</strong></span>
              <span>Accuracy <strong>{data.profile.accuracy}%</strong></span>
              <span>Win streak <strong>{data.profile.streak}</strong></span>
            </div>
          </article>
        </header>

        <div className="game-layout">
          <aside className="game-panel game-setup-panel">
            <div className="game-panel-heading"><p className="sm">Match setup</p><span>{mode === 'Ranked' ? `±${selectedFormat.rankedStake} RP` : 'No RP risk'}</span></div>
            <h3>Build your run</h3>
            <div className="game-setup-options">
              <fieldset className="game-option-group">
                <legend>Track</legend>
                <div className="game-option-grid">
                  {data.tracks.map((item) => (
                    <button aria-pressed={track === item} className={track === item ? 'is-active' : ''} key={item} onClick={() => { setTrack(item); resetRun(); }} type="button">{item}</button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="game-option-group">
                <legend>Mode</legend>
                <div className="game-option-grid game-option-grid--two">
                  {data.modes.map((item) => (
                    <button aria-pressed={mode === item.mode} className={mode === item.mode ? 'is-active' : ''} key={item.mode} onClick={() => { setMode(item.mode); resetRun(); }} type="button">{item.mode}<small>{item.reward}</small></button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="game-option-group">
                <legend>Run format</legend>
                <div className="game-format-grid">
                  {data.runFormats.map((format) => (
                    <button aria-pressed={formatId === format.id} className={formatId === format.id ? 'is-active' : ''} key={format.id} onClick={() => { setFormatId(format.id); setRemainingSeconds(format.minutes * 60); resetRun(); }} type="button"><span>{format.label}</span><strong>{format.minutes}m</strong></button>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="game-stake-card">
              <div><span>{mode === 'Ranked' ? 'RP at stake' : 'Practice reward'}</span><strong>{mode === 'Ranked' ? `±${selectedFormat.rankedStake}` : `${selectedFormat.xpMultiplier}× XP`}</strong></div>
              <p>{selectedFormat.questionCount} prompts / {selectedFormat.description}</p>
            </div>
            <button className="game-start-button" disabled={!deck.length} onClick={startMatch} type="button"><span>{state === 'complete' ? 'Queue another run' : mode === 'Ranked' ? 'Queue ranked run' : 'Start practice run'}</span><b aria-hidden="true">→</b></button>
          </aside>

          <main className={`game-panel game-arena game-arena--${state}`}>
            <div className="game-arena-top">
              <div><p className="sm">{track} / {mode} / {selectedFormat.label}</p><h2>{arenaTitle}</h2></div>
              <div className="game-timer" role="timer" aria-label={`${formatClock(remainingSeconds)} remaining`}><span>{state === 'setup' || state === 'queueing' || state === 'countdown' ? formatClock(totalSeconds) : formatClock(remainingSeconds)}</span><small>{Math.min(questionIndex + 1, deck.length)}/{deck.length || 1} prompts</small></div>
            </div>
            <div className="game-live-telemetry" aria-label="Run telemetry">
              <span>Score <strong>{correctCount}/{answers.length}</strong></span>
              <span>Streak <strong>{liveStreak}</strong></span>
              <span>Potential <strong>{mode === 'Ranked' ? `${formatSigned(earnedRp)} RP` : `${earnedXp} XP`}</strong></span>
            </div>
            <div aria-label="Challenge progress" aria-valuemax={100} aria-valuemin={0} aria-valuenow={Math.round(progress)} className="game-progress" role="progressbar"><span style={{width: `${progress}%`}} /></div>

            {state === 'setup' ? (
              <div className="game-empty-state"><div className="game-ready-number" aria-hidden="true">{String(deck.length).padStart(2, '0')}</div><div><p className="sm">Run manifest</p><h3>{selectedFormat.label} room</h3><p>{deck.length} {track} prompts, {selectedFormat.minutes} minutes, and {mode === 'Ranked' ? `${selectedFormat.rankedStake} RP in play` : 'zero ranked risk'}.</p></div></div>
            ) : null}
            {state === 'queueing' ? (
              <div aria-live="polite" className="game-queue-state"><div className="game-queue-visual" aria-hidden="true"><span /><span /><span /></div><p className="sm">{mode === 'Ranked' ? 'Checking season bracket' : 'Building practice room'}</p><h3>{mode === 'Ranked' ? 'Finding your run' : 'Preparing prompts'}</h3><p>Locking {track}, {selectedFormat.label}, and your current division profile.</p></div>
            ) : null}
            {state === 'countdown' ? (
              <div aria-live="assertive" className="game-countdown-state"><p className="sm">Run locked / focus the arena</p><strong>{Math.max(1, countdown)}</strong><span>{track} starts next</span></div>
            ) : null}
            {state === 'playing' && activeQuestion ? (
              <div className="game-question-card">
                <div className="game-question-meta"><p className="sm">Question {questionIndex + 1}</p><span>{activeQuestion.difficulty} / {activeQuestion.xp} base XP</span></div>
                <h3>{activeQuestion.prompt}</h3>
                <div className="game-answer-grid">
                  {activeQuestion.options.map((option, index) => {
                    const isCorrect = index === activeQuestion.answerIndex;
                    const isSelected = selectedAnswer === index;
                    const showResult = selectedAnswer !== null;
                    return (
                      <button aria-label={showResult && isCorrect ? `${option}. Correct answer` : showResult && isSelected ? `${option}. Incorrect answer` : option} className={[showResult && isCorrect ? 'is-correct' : '', showResult && isSelected && !isCorrect ? 'is-wrong' : ''].filter(Boolean).join(' ')} disabled={showResult} key={option} onClick={() => submitAnswer(index)} type="button">
                        <span>{String.fromCharCode(65 + index)}</span><b>{option}</b>{showResult && isCorrect ? <small>Correct</small> : null}{showResult && isSelected && !isCorrect ? <small>Missed</small> : null}
                      </button>
                    );
                  })}
                </div>
                {selectedAnswer !== null ? (
                  <div aria-live="polite" className="game-feedback"><div><strong>{selectedAnswer === activeQuestion.answerIndex ? 'Correct solve' : 'Missed solve'}</strong><p>{activeQuestion.explanation}</p></div><button onClick={nextQuestion} type="button">{questionIndex >= deck.length - 1 ? 'Finish run' : 'Next prompt'}</button></div>
                ) : null}
              </div>
            ) : null}
            {state === 'complete' ? (
              <div aria-live="polite" className="game-result">
                <div className="game-result-heading"><div><p className="sm">{completionReason === 'timeout' ? 'Timer expired' : 'Run verified'}</p><h3>{mode === 'Ranked' ? `${formatSigned(earnedRp)} RP` : `${earnedXp} XP`}</h3></div><span>{correctCount}/{deck.length} solved</span></div>
                <div className="game-result-grid"><span>Accuracy <strong>{accuracy}%</strong></span><span>XP gained <strong>+{earnedXp}</strong></span><span>RP change <strong>{formatSigned(earnedRp)}</strong></span><span>Fastest <strong>{fastestResponse ? `${fastestResponse.toFixed(1)}s` : '—'}</strong></span></div>
                <div className="game-result-rank"><div><span>{promoted ? 'Promotion unlocked' : 'Projected division progress'}</span><strong>{projectedRank.definition?.rank ?? data.profile.rank} / {projectedRp.toLocaleString()} RP</strong></div><div aria-label={`${Math.round(projectedRank.progress)} percent rank progress`} aria-valuemax={100} aria-valuemin={0} aria-valuenow={Math.round(projectedRank.progress)} className="game-rank-progress" role="progressbar"><span style={{width: `${projectedRank.progress}%`}} /></div></div>
                <div className="game-result-actions"><button onClick={startMatch} type="button">Replay format</button><button className="game-change-run-button" onClick={resetRun} type="button">Change run</button><Button href="/courses" variant="secondary">Train with courses</Button></div>
              </div>
            ) : null}
          </main>
        </div>

        <div className="game-bottom-grid">
          <article className="game-panel game-ranks-panel">
            <div className="game-section-heading"><div><p className="sm">Division system</p><h2>Rank path</h2></div><span>{data.profile.rp.toLocaleString()} RP</span></div>
            <div className="game-rank-focus"><div className="game-rank-mark" aria-hidden="true"><span>{profileRank.definition?.mark}</span></div><div><p>Current division</p><strong>{data.profile.rank} {data.profile.division}</strong><span>{nextRank ? `${Math.max(0, nextRank.minRp - data.profile.rp)} RP to ${nextRank.rank}` : 'Peak division reached'}</span></div></div>
            <ol className="game-rank-list">
              {data.rankDefinitions.map((definition, index) => {
                const distance = Math.abs(index - profileRank.activeIndex);
                const status = index < profileRank.activeIndex ? 'passed' : index === profileRank.activeIndex ? 'current' : index === profileRank.activeIndex + 1 ? 'next' : 'future';
                return <li data-near={distance <= 2} data-status={status} key={definition.rank}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{definition.rank}</strong><small>{definition.minRp.toLocaleString()}+ RP</small></div><b>{definition.mark}</b></li>;
              })}
            </ol>
          </article>

          <article className="game-panel game-leaderboard-panel">
            <div className="game-section-heading game-section-heading--leaderboard"><div><p className="sm">Season {String(data.season.number).padStart(2, '0')}</p><h2>Leaderboard</h2></div><span>{filteredLeaderboard.length} players shown</span></div>
            <div className="game-leaderboard-controls">
              <div aria-label="Leaderboard scope" className="game-segmented-control">{(['Overall', 'My track'] as LeaderboardScope[]).map((scope) => <button aria-pressed={leaderboardScope === scope} className={leaderboardScope === scope ? 'is-active' : ''} key={scope} onClick={() => setLeaderboardScope(scope)} type="button">{scope}</button>)}</div>
              <label><span className="game-visually-hidden">Run format</span><select value={leaderboardFormat} onChange={(event) => setLeaderboardFormat(event.target.value as 'all' | RunFormatId)}><option value="all">All formats</option>{data.runFormats.map((format) => <option key={format.id} value={format.id}>{format.label}</option>)}</select></label>
            </div>
            {filteredLeaderboard.length ? (
              <>
                <div className="game-podium" aria-label="Top three players">{filteredLeaderboard.slice(0, 3).map((entry) => <article data-position={entry.position} key={entry.id}><span>#{entry.position}</span><div className="game-player-initials" aria-hidden="true">{entry.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div><strong>{entry.name}</strong><small>{entry.rank} {entry.division}</small><b>{entry.rp.toLocaleString()} RP</b></article>)}</div>
                <div className="game-leaderboard-table-wrap"><table className="game-leaderboard-table"><caption className="game-visually-hidden">{data.season.name} season leaderboard</caption><thead><tr><th>Pos.</th><th>Player</th><th className="game-col-optional">Record</th><th className="game-col-optional">Accuracy</th><th>RP</th><th>Move</th></tr></thead><tbody>{filteredLeaderboard.map((entry) => <tr data-current={entry.isCurrentUser || undefined} key={entry.id}><td><strong>#{entry.position}</strong></td><td><div className="game-leaderboard-person"><span>{entry.name}{entry.isCurrentUser ? ' / You' : ''}</span><small>{entry.track} / {entry.rank} {entry.division}</small></div></td><td className="game-col-optional">{entry.wins}-{entry.losses}</td><td className="game-col-optional">{entry.accuracy}%</td><td><b>{entry.rp.toLocaleString()}</b></td><td><span className="game-position-delta" data-direction={entry.positionDelta > 0 ? 'up' : entry.positionDelta < 0 ? 'down' : 'steady'}>{entry.positionDelta > 0 ? `+${entry.positionDelta}` : entry.positionDelta < 0 ? entry.positionDelta : '—'}</span></td></tr>)}</tbody></table></div>
              </>
            ) : <p className="game-leaderboard-empty">No players match this run format yet.</p>}
            {currentUserEntry ? <div className="game-player-pin"><span>Your season position</span><strong>#{currentUserEntry.position}</strong><p>{currentUserEntry.rp.toLocaleString()} RP / {formatSigned(currentUserEntry.positionDelta)} places</p></div> : null}
          </article>
        </div>

        <article className="game-panel game-history-panel">
          <div className="game-section-heading"><div><p className="sm">Verified activity</p><h2>Recent matches</h2></div><span>{data.matchHistory.length} latest runs</span></div>
          <div className="game-history-list">{data.matchHistory.map((match) => { const format = data.runFormats.find((item) => item.id === match.runFormat); return <div data-result={match.result.toLowerCase().replace(' ', '-')} key={match.id}><time dateTime={match.playedAt}>{formatMatchDate(match.playedAt)}</time><span><strong>{match.track}</strong><small>{match.mode} / {format?.label ?? match.runFormat}</small></span><b>{match.result}</b><span><strong>{match.accuracy}%</strong><small>Accuracy</small></span><span><strong>+{match.xpDelta}</strong><small>XP</small></span><span><strong>{formatSigned(match.rpDelta)}</strong><small>RP</small></span></div>; })}</div>
        </article>
      </div>
    </section>
  );
}
