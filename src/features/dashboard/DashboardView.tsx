import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Dumbbell,
  Flame,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { DISPLAY_SECTION_ORDER, SECTIONS } from '../../data/sections';
import { buildPracticeDeck } from '../../lib/deck';
import { computeReadiness } from '../../lib/readiness';
import { formatClock, formatRelativeDate } from '../../lib/time';
import { useMockStore } from '../../state/mockStore';
import { useProgressStore } from '../../state/progressStore';
import { useSessionStore } from '../../state/sessionStore';
import { Badge, Button, Card, ProgressBar } from '../../components/ui/primitives';

function RingGauge({ value }: { value: number | null }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  const pct = value ?? 0;
  const offset = c - (pct / 100) * c;
  const strokeColor =
    value === null
      ? 'var(--k53-line)'
      : value >= 85
        ? 'var(--k53-good)'
        : value >= 65
          ? '#f2c200'
          : '#c8102e';

  return (
    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
      <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90">
        <circle
          cx="56"
          cy="56"
          r={r}
          fill="none"
          stroke="var(--k53-surface-2)"
          strokeWidth="10"
        />
        <circle
          cx="56"
          cy="56"
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold text-ink">
          {value === null ? '—' : `${value}%`}
        </span>
        <span className="text-[10px] font-bold tracking-wider text-muted uppercase">Readiness</span>
      </div>
    </div>
  );
}

export function DashboardView() {
  const navigate = useNavigate();
  const progress = useProgressStore((s) => s.data);
  const activeMock = useMockStore((s) => s.data.active);
  const mockHistory = useMockStore((s) => s.data.history);
  const session = useSessionStore((s) => s.session);
  const startSession = useSessionStore((s) => s.startSession);

  const readiness = useMemo(
    () => computeReadiness(progress, mockHistory),
    [progress, mockHistory]
  );

  const mistakeCount = progress.mistakes.length;
  const hasResumableSession =
    session && session.cursor < session.items.length && session.items.length > 0;

  const startQuickDrill = () => {
    const items = buildPracticeDeck({
      filter: 'all',
      length: 10,
      progress,
    });
    startSession({ kind: 'drill', filter: 'all', items });
    navigate('/practice');
  };

  // Determine Primary CTA
  let primaryCta: { title: string; subtitle: string; action: () => void; label: string };
  if (activeMock) {
    const left = Math.max(0, activeMock.endsAt - Date.now());
    primaryCta = {
      title: 'Mock test in progress',
      subtitle: `Question ${activeMock.cursor + 1} of 64 · ${formatClock(left)} remaining`,
      label: 'Resume Mock Test',
      action: () => navigate('/mock/test'),
    };
  } else if (hasResumableSession) {
    primaryCta = {
      title: 'Continue where you left off',
      subtitle: `Question ${session.cursor + 1} of ${session.items.length} in your active practice set`,
      label: 'Continue Practice',
      action: () => navigate('/practice'),
    };
  } else if (readiness.totalAnswers === 0) {
    primaryCta = {
      title: 'Start with the K53 basics',
      subtitle: 'Learn what sign shapes and colours mean first, or jump straight into a 10-question drill.',
      label: 'Start Quick 10-Question Drill',
      action: startQuickDrill,
    };
  } else {
    primaryCta = {
      title: 'Ready for a quick drill?',
      subtitle: '10 questions weighted toward your weakest topics and unseen K53 rules.',
      label: 'Quick 10-Question Drill',
      action: startQuickDrill,
    };
  }

  return (
    <div className="space-y-6">
      {/* Hero: Readiness + Primary CTA */}
      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <RingGauge value={readiness.score} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  tone={
                    readiness.label === 'Test ready'
                      ? 'good'
                      : readiness.label === 'Nearly ready'
                        ? 'warn'
                        : 'neutral'
                  }
                >
                  {readiness.label}
                </Badge>
                {readiness.studyStreakDays > 0 && (
                  <Badge tone="warn">
                    <Flame className="h-3.5 w-3.5" />
                    {readiness.studyStreakDays}-day streak
                  </Badge>
                )}
              </div>

              <h1 className="mt-2 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                {primaryCta.title}
              </h1>
              <p className="mt-1 text-sm text-muted">{primaryCta.subtitle}</p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button variant="primary" onClick={primaryCta.action}>
                  <Play className="h-4 w-4 fill-current" />
                  {primaryCta.label}
                </Button>
                {readiness.totalAnswers === 0 && (
                  <Button variant="secondary" onClick={() => navigate('/learn/control')}>
                    <BookOpen className="h-4 w-4" />
                    Basic 1: Sign Shapes
                  </Button>
                )}
              </div>
            </div>
          </div>

          {readiness.score === null && (
            <p className="mt-4 rounded-xl bg-bg px-3.5 py-2.5 text-xs text-muted">
              Answer <strong>{Math.max(0, 30 - readiness.totalAnswers)} more questions</strong> to unlock your Test Readiness Score. In the real K53 exam you must pass every section separately.
            </p>
          )}
        </Card>

        {/* Section Progress Bars */}
        <Card className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold tracking-wide text-muted uppercase">
                Section Mastery
              </h2>
              <span className="text-xs text-muted">Tick = real pass mark</span>
            </div>
            <div className="mt-4 space-y-4">
              {DISPLAY_SECTION_ORDER.map((secId) => {
                const sec = SECTIONS[secId];
                const stat = readiness.sections[secId];
                const acc = stat.rollingAccuracy;
                const passing = acc !== null && acc >= sec.passPct;

                return (
                  <div key={secId}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-bold text-ink">{sec.name}</span>
                      <span className="text-xs font-semibold text-muted">
                        {acc !== null ? (
                          <strong className={passing ? 'text-good' : 'text-ink'}>{acc}%</strong>
                        ) : (
                          '—'
                        )}{' '}
                        · {stat.seenCount}/{stat.totalCount} seen
                      </span>
                    </div>
                    <ProgressBar
                      value={acc ?? 0}
                      passMarkPct={sec.passPct}
                      colorClass={passing ? 'bg-good' : 'bg-sign-red'}
                      className="mt-1.5"
                    />
                  </div>
                );
              })}
            </div>
          </div>
          <p className="mt-4 text-xs text-muted">
            Pass marks: Signs 23/28 (82%) · Rules 22/28 (79%) · Controls 6/8 (75%)
          </p>
        </Card>
      </div>

      {/* Quick Action Cards */}
      <section aria-label="Quick actions" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Link to="/learn" className="group block no-underline">
          <Card className="h-full p-4 transition group-hover:border-asphalt/40 group-hover:shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-info-blue/12 text-info-blue">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-base font-extrabold text-ink">Learn Basics</h3>
            <p className="mt-0.5 text-xs text-muted">21 visual K53 lessons</p>
          </Card>
        </Link>

        <Link to="/practice" className="group block no-underline">
          <Card className="h-full p-4 transition group-hover:border-asphalt/40 group-hover:shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-good/12 text-good">
              <Dumbbell className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-base font-extrabold text-ink">Practice</h3>
            <p className="mt-0.5 text-xs text-muted">Filtered drills &amp; Speed-Run</p>
          </Card>
        </Link>

        <Link
          to="/practice?filter=mistakes"
          className={`group block no-underline ${mistakeCount === 0 ? 'opacity-75' : ''}`}
        >
          <Card className="h-full p-4 transition group-hover:border-sign-red/50 group-hover:shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sign-red/12 text-sign-red">
                <AlertCircle className="h-5 w-5" />
              </div>
              <Badge tone={mistakeCount > 0 ? 'bad' : 'neutral'}>{mistakeCount}</Badge>
            </div>
            <h3 className="mt-3 text-base font-extrabold text-ink">Review Mistakes</h3>
            <p className="mt-0.5 text-xs text-muted">
              {mistakeCount > 0
                ? `${mistakeCount} question${mistakeCount === 1 ? '' : 's'} to master`
                : 'No mistakes saved yet'}
            </p>
          </Card>
        </Link>

        <Link to="/mock" className="group block no-underline">
          <Card className="h-full p-4 transition group-hover:border-asphalt/40 group-hover:shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-road-yellow/25 text-ink">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-base font-extrabold text-ink">Mock Test</h3>
            <p className="mt-0.5 text-xs text-muted">64 Qs · 60 min eNaTIS exam</p>
          </Card>
        </Link>
      </section>

      {/* Weakest Families + Speed-Run + Recent Mocks */}
      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-muted uppercase">
              <Sparkles className="h-4 w-4 text-sign-red" /> Focus Next
            </h2>
            <Link to="/learn" className="text-xs font-bold text-sign-red hover:underline">
              All 21 basics →
            </Link>
          </div>

          {readiness.weakestFamilies.length > 0 ? (
            <div className="mt-3 divide-y divide-line">
              {readiness.weakestFamilies.map((wf) => (
                <div key={wf.family} className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink">{wf.title}</p>
                    <p className="text-xs text-muted">
                      {SECTIONS[wf.section].shortName} ·{' '}
                      {wf.reason === 'unseen'
                        ? 'Not practised yet'
                        : `${wf.accuracy}% recent accuracy`}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => navigate(`/practice?family=${wf.family}`)}
                  >
                    Practise <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-xl bg-bg p-4 text-sm text-muted">
              Keep practising across Signs, Rules, and Vehicle Controls — your weakest lesson families will surface here automatically.
            </div>
          )}

          {/* Speed-Run Callout */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-road-yellow/50 bg-road-yellow/12 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-road-yellow text-asphalt">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-ink">60-Second Sign Speed-Run</p>
                <p className="text-xs text-muted">
                  {progress.speedRun.runs > 0
                    ? `Best: ${progress.speedRun.best} signs · Best streak: ${progress.speedRun.bestStreak}`
                    : 'Rapid-fire South African road signs with streak multiplier'}
                </p>
              </div>
            </div>
            <Button size="sm" variant="primary" onClick={() => navigate('/practice/speed-run')}>
              Play
            </Button>
          </div>
        </Card>

        {/* Recent Mock Tests */}
        <Card className="p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold tracking-wide text-muted uppercase">
              Recent Mock Tests
            </h2>
            <Link to="/mock" className="text-xs font-bold text-sign-red hover:underline">
              View all →
            </Link>
          </div>

          {mockHistory.length === 0 ? (
            <div className="mt-4 rounded-xl bg-bg p-4 text-sm text-muted">
              No mock tests completed yet. Try a full 64-question timed exam whenever you&apos;re ready to benchmark yourself.
            </div>
          ) : (
            <div className="mt-3 divide-y divide-line">
              {mockHistory.slice(0, 5).map((attempt) => {
                const totalRight =
                  attempt.sections.signs.correct +
                  attempt.sections.rules.correct +
                  attempt.sections.controls.correct;
                return (
                  <Link
                    key={attempt.id}
                    to={`/mock/results/${attempt.id}`}
                    className="flex items-center justify-between gap-2 py-2.5 text-sm no-underline hover:opacity-80"
                  >
                    <div>
                      <p className="font-bold text-ink">{totalRight} / 64</p>
                      <p className="text-xs text-muted">{formatRelativeDate(attempt.finishedAt)}</p>
                    </div>
                    <Badge tone={attempt.passed ? 'good' : 'bad'}>
                      {attempt.passed ? 'Passed' : 'Not yet'}
                    </Badge>
                  </Link>
                );
              })}
            </div>
          )}
        </Card>
      </div>

      <p className="text-xs leading-relaxed text-muted">
        Practice questions are written from the South African K53 Code B syllabus and are not copied from the unpublished official eNaTIS question pool. Also study the free K53 manual from your testing centre.
      </p>
    </div>
  );
}
