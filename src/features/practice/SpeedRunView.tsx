import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Flame, Play, RotateCcw, Trophy, Zap } from 'lucide-react';
import type { SignId } from '../../data/types';
import { useCountdown } from '../../hooks/useCountdown';
import { useHotkeys } from '../../hooks/useHotkeys';
import { buildSpeedRunRound, type SpeedRunRound } from '../../lib/deck';
import { formatClock } from '../../lib/time';
import { useProgressStore } from '../../state/progressStore';
import { Visual } from '../../visuals/Visual';
import { Badge, Button, Card, Kbd, ProgressBar } from '../../components/ui/primitives';

const RUN_DURATION_MS = 60_000;
const PENALTY_MS = 2_000;

export function SpeedRunView() {
  const srStats = useProgressStore((s) => s.data.speedRun);
  const recordSpeedRun = useProgressStore((s) => s.recordSpeedRun);

  const [phase, setPhase] = useState<'intro' | 'playing' | 'done'>('intro');
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [round, setRound] = useState<SpeedRunRound>(() => buildSpeedRunRound());
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [flash, setFlash] = useState<'good' | 'bad' | null>(null);
  const [signLog, setSignLog] = useState<Array<{ signId: SignId; label: string; correct: boolean; family: string }>>([]);

  const finishRun = useCallback(() => {
    setPhase((prev) => {
      if (prev !== 'playing') return prev;
      recordSpeedRun(
        score,
        bestStreak,
        signLog.map((s) => ({ signId: s.signId, correct: s.correct }))
      );
      return 'done';
    });
  }, [score, bestStreak, signLog, recordSpeedRun]);

  const remaining = useCountdown(phase === 'playing' ? endsAt : null, finishRun);

  const startGame = useCallback(() => {
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setSignLog([]);
    setFlash(null);
    setRound(buildSpeedRunRound());
    setEndsAt(Date.now() + RUN_DURATION_MS);
    setPhase('playing');
  }, []);

  const choose = useCallback(
    (idx: number) => {
      if (phase !== 'playing') return;
      const ok = idx === round.correctIndex;
      setSignLog((prev) => [
        ...prev,
        {
          signId: round.entry.signId,
          label: round.entry.label,
          correct: ok,
          family: round.entry.family,
        },
      ]);

      if (ok) {
        setScore((s) => s + 1);
        setStreak((st) => {
          const next = st + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
        setFlash('good');
      } else {
        setStreak(0);
        setEndsAt((t) => (t ? Math.max(Date.now(), t - PENALTY_MS) : t));
        setFlash('bad');
      }

      window.setTimeout(() => setFlash(null), 180);
      setRound(buildSpeedRunRound(round.entry.signId));
    },
    [phase, round]
  );

  const hotkeys = useMemo(
    () => ({
      '1': () => choose(0),
      '2': () => choose(1),
      '3': () => choose(2),
      '4': () => choose(3),
      a: () => choose(0),
      b: () => choose(1),
      c: () => choose(2),
      d: () => choose(3),
      Enter: () => phase !== 'playing' && startGame(),
    }),
    [choose, phase, startGame]
  );

  useHotkeys(hotkeys, true);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <Link
          to="/practice"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-muted no-underline hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Practice
        </Link>
        <Badge tone="warn">
          <Trophy className="h-3.5 w-3.5" /> Best: {srStats.best}
        </Badge>
      </div>

      {phase === 'intro' && (
        <Card className="p-6 text-center sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-road-yellow text-asphalt">
            <Zap className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-ink sm:text-3xl">
            60-Second Sign Speed-Run
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Identify as many South African road signs and markings as you can in 60 seconds. Wrong answers cost 2 seconds and reset your streak.
          </p>

          <div className="mt-6 flex justify-center">
            <Button variant="primary" size="lg" onClick={startGame}>
              <Play className="h-4 w-4 fill-current" /> Start 60s Speed-Run
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted">
            Tip: Use keys <Kbd>1</Kbd>–<Kbd>4</Kbd> on desktop for maximum speed.
          </p>
        </Card>
      )}

      {phase === 'playing' && (
        <div className="space-y-4">
          {/* HUD */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-line bg-surface px-3.5 py-1.5 text-center">
                <span className="block text-[10px] font-bold text-muted uppercase">Score</span>
                <strong className="text-xl font-extrabold text-ink">{score}</strong>
              </div>
              <div className="rounded-xl border border-line bg-surface px-3.5 py-1.5 text-center">
                <span className="block text-[10px] font-bold text-muted uppercase">Streak</span>
                <strong className="inline-flex items-center gap-1 text-xl font-extrabold text-ink">
                  {streak >= 5 && <Flame className="h-4 w-4 text-sign-red fill-road-yellow" />}
                  {streak}
                </strong>
              </div>
            </div>

            <div
              className={`rounded-xl px-4 py-2 font-mono text-xl font-extrabold ${
                remaining <= 10_000
                  ? 'bg-sign-red text-white'
                  : 'bg-asphalt text-road-yellow'
              }`}
            >
              {formatClock(remaining)}
            </div>
          </div>

          <ProgressBar
            value={(remaining / RUN_DURATION_MS) * 100}
            colorClass={remaining <= 10_000 ? 'bg-sign-red' : 'bg-road-yellow'}
          />

          <Card
            className={`overflow-hidden transition-colors duration-150 ${
              flash === 'good'
                ? 'ring-2 ring-good'
                : flash === 'bad'
                  ? 'ring-2 ring-bad animate-shake'
                  : ''
            }`}
          >
            <div className="flex min-h-[210px] items-center justify-center border-b border-line bg-surface-2 p-6">
              <Visual visual={{ kind: 'sign', id: round.entry.signId }} />
            </div>

            <div className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2 sm:p-5">
              {round.options.map((opt, idx) => (
                <button
                  key={`${round.entry.signId}-${idx}`}
                  type="button"
                  onClick={() => choose(idx)}
                  className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-line bg-bg px-4 py-3 text-left text-sm font-bold text-ink transition hover:border-asphalt/60 hover:bg-surface-2 active:translate-y-px"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-line text-xs font-extrabold text-ink">
                    {idx + 1}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {phase === 'done' && (
        <Card className="p-6 sm:p-8">
          <Badge tone="brand">Time&apos;s up!</Badge>
          <h2 className="mt-2 text-3xl font-extrabold text-ink">{score} signs identified</h2>
          <p className="mt-1 text-sm text-muted">
            Longest streak: <strong>{bestStreak}</strong> · Personal best:{' '}
            <strong>{Math.max(srStats.best, score)}</strong>
          </p>

          {(() => {
            const missed = signLog.filter((s) => !s.correct);
            if (missed.length === 0) {
              return (
                <p className="mt-4 rounded-xl bg-good/12 px-4 py-3 text-sm font-semibold text-good">
                  Zero mistakes in this run — razor-sharp sign recognition!
                </p>
              );
            }
            return (
              <div className="mt-5">
                <h3 className="text-xs font-extrabold tracking-wide text-muted uppercase">
                  Missed signs ({missed.length})
                </h3>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {missed.map((m, i) => (
                    <Link
                      key={i}
                      to={`/learn/${m.family}`}
                      className="flex items-center gap-3 rounded-xl border border-line bg-bg p-2.5 no-underline hover:border-sign-red/50"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-surface-2 p-1.5">
                        <Visual visual={{ kind: 'sign', id: m.signId }} compact />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink">{m.label}</p>
                        <p className="text-xs text-sign-red">Review basic →</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })()}

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button variant="primary" onClick={startGame}>
              <RotateCcw className="h-4 w-4" /> Play again
            </Button>
            <Link to="/practice" className="no-underline">
              <Button variant="secondary">Back to Practice</Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}
