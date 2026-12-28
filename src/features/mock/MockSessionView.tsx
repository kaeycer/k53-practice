import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Grid2x2,
  LogOut,
  X,
} from 'lucide-react';
import { QUESTION_BY_ID } from '../../data/questions';
import { MOCK_SECTION_ORDER, SECTIONS } from '../../data/sections';
import { useCountdown } from '../../hooks/useCountdown';
import { useHotkeys } from '../../hooks/useHotkeys';
import { formatClock } from '../../lib/time';
import { useMockStore } from '../../state/mockStore';
import { useProgressStore } from '../../state/progressStore';
import { QuestionCard } from '../../components/quiz/QuestionCard';
import { Button, Card } from '../../components/ui/primitives';

export function MockSessionView() {
  const navigate = useNavigate();
  const active = useMockStore((s) => s.data.active);
  const selectAnswer = useMockStore((s) => s.selectAnswer);
  const toggleFlag = useMockStore((s) => s.toggleFlag);
  const setCursor = useMockStore((s) => s.setCursor);
  const submitMock = useMockStore((s) => s.submitMock);
  const recordAnswer = useProgressStore((s) => s.recordAnswer);

  const [navOpen, setNavOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);

  // Redirect if no active mock
  useEffect(() => {
    if (!active) {
      navigate('/mock', { replace: true });
    }
  }, [active, navigate]);

  // Warn before closing/reloading tab
  useEffect(() => {
    if (!active) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [active]);

  const finishAndRecord = useCallback(
    (timedOut = false) => {
      const finished = submitMock(timedOut);
      if (!finished) return;
      // Record every answered question into global progress & mistakes
      for (const item of finished.items) {
        if (item.chosen !== null) {
          const isCorrect = item.order[item.chosen] === 0;
          recordAnswer(item.qid, isCorrect, 'm');
        }
      }
      navigate(`/mock/results/${finished.id}`, { replace: true });
    },
    [submitMock, recordAnswer, navigate]
  );

  const remaining = useCountdown(active?.endsAt ?? null, () => finishAndRecord(true));

  const cursor = active?.cursor ?? 0;
  const currentItem = active ? active.items[cursor] : null;
  const currentQuestion = currentItem ? QUESTION_BY_ID[currentItem.qid] : null;

  const hotkeys = useMemo(
    () => ({
      '1': () => active && selectAnswer(cursor, 0),
      '2': () => active && selectAnswer(cursor, 1),
      '3': () => active && selectAnswer(cursor, 2),
      '4': () => active && selectAnswer(cursor, 3),
      a: () => active && selectAnswer(cursor, 0),
      b: () => active && selectAnswer(cursor, 1),
      c: () => active && selectAnswer(cursor, 2),
      d: () => active && selectAnswer(cursor, 3),
      ArrowLeft: () => active && cursor > 0 && setCursor(cursor - 1),
      ArrowRight: () => active && cursor < active.items.length - 1 && setCursor(cursor + 1),
      Enter: () => {
        if (!active) return;
        if (cursor < active.items.length - 1) setCursor(cursor + 1);
        else setSubmitOpen(true);
      },
      f: () => active && toggleFlag(cursor),
      g: () => setNavOpen((v) => !v),
      Escape: () => {
        setNavOpen(false);
        setSubmitOpen(false);
        setExitOpen(false);
      },
    }),
    [active, cursor, selectAnswer, setCursor, toggleFlag]
  );

  useHotkeys(hotkeys, Boolean(active) && !submitOpen && !exitOpen);

  if (!active || !currentItem || !currentQuestion) return null;

  const answeredCount = active.answers.filter((a) => a !== null).length;
  const flaggedCount = active.flags.filter(Boolean).length;
  const unansweredCount = active.items.length - answeredCount;
  const isFlagged = active.flags[cursor];

  const timerTone =
    remaining <= 5 * 60_000
      ? 'bg-sign-red text-white'
      : remaining <= 10 * 60_000
        ? 'bg-road-yellow text-asphalt'
        : 'bg-white/12 text-white';

  // Section ranges for grouped navigator
  const sectionRanges = MOCK_SECTION_ORDER.reduce<
    Array<{ section: (typeof MOCK_SECTION_ORDER)[number]; start: number; end: number }>
  >((acc, sec) => {
    const start = acc.length === 0 ? 0 : acc[acc.length - 1].end;
    const end = start + SECTIONS[sec].mockCount;
    acc.push({ section: sec, start, end });
    return acc;
  }, []);

  const navigatorGrid = (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-asphalt dark:bg-road-yellow" /> Answered ({answeredCount})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-line bg-bg" /> Unanswered ({unansweredCount})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-sign-red" /> Flagged ({flaggedCount})
        </span>
      </div>

      {sectionRanges.map(({ section, start, end }) => (
        <div key={section}>
          <p className="mb-1.5 text-[11px] font-extrabold tracking-wide text-muted uppercase">
            {SECTIONS[section].name} ({start + 1}–{end})
          </p>
          <div className="grid grid-cols-8 gap-1.5">
            {Array.from({ length: end - start }, (_, offset) => {
              const i = start + offset;
              const isCurrent = i === cursor;
              const isAns = active.answers[i] !== null;
              const isFlg = active.flags[i];

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setCursor(i);
                    setNavOpen(false);
                  }}
                  aria-label={`Question ${i + 1}${isAns ? ', answered' : ''}${isFlg ? ', flagged' : ''}`}
                  className={`relative flex h-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-extrabold transition ${
                    isCurrent
                      ? 'border-road-yellow ring-2 ring-road-yellow'
                      : 'border-line'
                  } ${
                    isAns
                      ? 'bg-asphalt text-white dark:bg-road-yellow dark:text-asphalt'
                      : 'bg-bg text-ink hover:bg-surface-2'
                  }`}
                >
                  {i + 1}
                  {isFlg && (
                    <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-sign-red ring-2 ring-surface" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      {/* Distraction-free Exam Header */}
      <header className="sticky top-0 z-30 bg-asphalt text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setExitOpen(true)}
              aria-label="Exit mock test"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/90 hover:bg-white/15"
            >
              <LogOut className="h-4 w-4" />
            </button>
            <div className="leading-tight">
              <div className="text-sm font-extrabold">
                Question {cursor + 1} <span className="font-normal text-white/65">of 64</span>
              </div>
              <div className="text-[11px] font-semibold text-white/75">
                {SECTIONS[currentQuestion.section].name}
              </div>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-sm font-extrabold ${timerTone}`}
          >
            <Clock className="h-4 w-4" />
            {formatClock(remaining)}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFlag(cursor)}
              aria-pressed={isFlagged}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition ${
                isFlagged
                  ? 'border-sign-red bg-sign-red text-white'
                  : 'border-white/20 bg-white/8 text-white/90 hover:bg-white/15'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>

            <button
              type="button"
              onClick={() => setNavOpen(true)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3 text-xs font-bold text-white hover:bg-white/15 lg:hidden"
            >
              <Grid2x2 className="h-4 w-4" />
              <span>1–64</span>
            </button>

            <Button size="sm" variant="primary" onClick={() => setSubmitOpen(true)}>
              Finish
            </Button>
          </div>
        </div>
        <div className="road-stripe" />
      </header>

      {/* Main Exam Layout */}
      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <QuestionCard
            question={currentQuestion}
            order={currentItem.order}
            mode="exam"
            selectedIndex={active.answers[cursor]}
            onSelect={(optIdx) => selectAnswer(cursor, optIdx)}
            metaRight={`${answeredCount}/64 answered`}
            footer={
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                <Button
                  size="sm"
                  disabled={cursor === 0}
                  onClick={() => setCursor(cursor - 1)}
                >
                  <ArrowLeft className="h-4 w-4" /> Previous
                </Button>

                <div className="flex items-center gap-2">
                  {active.answers[cursor] === null && cursor < active.items.length - 1 && (
                    <Button size="sm" variant="ghost" onClick={() => setCursor(cursor + 1)}>
                      Skip
                    </Button>
                  )}
                  {cursor < active.items.length - 1 ? (
                    <Button variant="primary" size="sm" onClick={() => setCursor(cursor + 1)}>
                      Next <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button variant="primary" size="sm" onClick={() => setSubmitOpen(true)}>
                      <CheckCircle2 className="h-4 w-4" /> Review &amp; Submit
                    </Button>
                  )}
                </div>
              </div>
            }
          />
        </div>

        {/* Desktop 1-64 Navigator Sidebar */}
        <aside className="hidden lg:col-span-4 lg:block">
          <Card className="sticky top-24 p-4">
            <h2 className="mb-3 text-xs font-extrabold tracking-wide text-muted uppercase">
              Question Navigator
            </h2>
            {navigatorGrid}
          </Card>
        </aside>
      </div>

      {/* Mobile Navigator Bottom Sheet */}
      {navOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-[2px] lg:hidden"
          onClick={(e) => e.target === e.currentTarget && setNavOpen(false)}
        >
          <div className="max-h-[82vh] w-full overflow-y-auto rounded-t-2xl border-t border-line bg-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-ink">Question Navigator (1–64)</h2>
              <button
                type="button"
                onClick={() => setNavOpen(false)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {navigatorGrid}
          </div>
        </div>
      )}

      {/* Submit Confirmation Dialog */}
      {submitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md p-6 shadow-xl">
            <h2 className="text-xl font-extrabold text-ink">Submit Mock Test?</h2>
            <p className="mt-2 text-sm text-muted">
              You have answered <strong>{answeredCount}</strong> of <strong>64</strong> questions.
              {unansweredCount > 0 && (
                <span className="mt-1 block font-semibold text-bad">
                  {unansweredCount} question{unansweredCount === 1 ? '' : 's'} still unanswered.
                </span>
              )}
              {flaggedCount > 0 && (
                <span className="mt-1 block font-semibold text-ink">
                  {flaggedCount} question{flaggedCount === 1 ? '' : 's'} flagged for review.
                </span>
              )}
            </p>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              {unansweredCount > 0 && (
                <Button
                  size="sm"
                  onClick={() => {
                    const firstBlank = active.answers.findIndex((a) => a === null);
                    if (firstBlank >= 0) setCursor(firstBlank);
                    setSubmitOpen(false);
                  }}
                >
                  Jump to unanswered
                </Button>
              )}
              <Button size="sm" onClick={() => setSubmitOpen(false)}>
                Keep working
              </Button>
              <Button variant="primary" size="sm" onClick={() => finishAndRecord(false)}>
                Submit exam
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Exit Confirmation Dialog */}
      {exitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md p-6 shadow-xl">
            <h2 className="text-xl font-extrabold text-ink">Pause &amp; leave exam?</h2>
            <p className="mt-2 text-sm text-muted">
              Your progress is saved automatically, and the timer will continue counting down while you are away.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button size="sm" onClick={() => setExitOpen(false)}>
                Stay in exam
              </Button>
              <Button variant="primary" size="sm" onClick={() => navigate('/mock')}>
                Leave for now
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
