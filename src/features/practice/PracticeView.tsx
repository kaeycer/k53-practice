import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { ArrowRight, CheckCircle2, RotateCcw, X, Zap } from 'lucide-react';
import { LESSON_BY_ID } from '../../data/lessons';
import { QUESTION_BY_ID } from '../../data/questions';
import type { FamilyId, SectionId } from '../../data/types';
import { useHotkeys } from '../../hooks/useHotkeys';
import { buildPracticeDeck } from '../../lib/deck';
import { usePrefsStore, type SessionLength } from '../../state/prefsStore';
import { useProgressStore } from '../../state/progressStore';
import { useSessionStore } from '../../state/sessionStore';
import { QuestionCard } from '../../components/quiz/QuestionCard';
import { Badge, Button, Card, Kbd, ProgressBar } from '../../components/ui/primitives';

type FilterId = 'all' | SectionId | 'mistakes';

const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'signs', label: 'Signs & Markings' },
  { id: 'rules', label: 'Rules' },
  { id: 'controls', label: 'Vehicle Controls' },
  { id: 'mistakes', label: 'My Mistakes' },
];

export function PracticeView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const progress = useProgressStore((s) => s.data);
  const recordAnswer = useProgressStore((s) => s.recordAnswer);
  const defaultLength = usePrefsStore((s) => s.prefs.defaultSessionLength);
  const showHints = usePrefsStore((s) => s.prefs.keyboardHints);

  const session = useSessionStore((s) => s.session);
  const startSession = useSessionStore((s) => s.startSession);
  const recordSelection = useSessionStore((s) => s.recordSelection);
  const advance = useSessionStore((s) => s.advance);

  const urlFilter = searchParams.get('filter') as FilterId | null;
  const urlFamily = searchParams.get('family') as FamilyId | null;

  const [length, setLength] = useState<SessionLength>(defaultLength);

  const activeFilter: FilterId =
    urlFilter && FILTERS.some((f) => f.id === urlFilter)
      ? urlFilter
      : session?.filter ?? 'all';
  const activeFamily: FamilyId | undefined =
    urlFamily && LESSON_BY_ID[urlFamily]
      ? urlFamily
      : urlFilter
        ? undefined
        : session?.family;

  const launchDeck = useCallback(
    (filter: FilterId, family: FamilyId | undefined, len: SessionLength) => {
      const items = buildPracticeDeck({
        filter,
        family,
        length: family ? 'all' : len,
        progress,
      });
      startSession({ kind: 'practice', filter, family, items });
    },
    [progress, startSession]
  );

  // Sync URL params or initialize a fresh deck if none exists
  useEffect(() => {
    const needsNew =
      !session ||
      (urlFilter && (session.filter !== urlFilter || session.family !== undefined)) ||
      (urlFamily && session.family !== urlFamily);

    if (needsNew) {
      launchDeck(activeFilter, activeFamily, length);
    }
  }, [urlFilter, urlFamily]);

  const handleFilterClick = (f: FilterId) => {
    setSearchParams(f === 'all' ? {} : { filter: f });
    launchDeck(f, undefined, length);
  };

  const handleLengthClick = (len: SessionLength) => {
    setLength(len);
    launchDeck(activeFilter, activeFamily, len);
  };

  const currentItem =
    session && session.cursor < session.items.length ? session.items[session.cursor] : null;
  const currentQuestion = currentItem ? QUESTION_BY_ID[currentItem.qid] : null;
  const chosenIdx =
    session && currentItem ? session.chosenIndices[session.cursor] : null;
  const isAnswered = chosenIdx !== null;

  const handleSelect = useCallback(
    (optIdx: number) => {
      if (!session || !currentItem || !currentQuestion || isAnswered) return;
      const isCorrect = currentItem.order[optIdx] === 0;
      recordSelection(session.cursor, optIdx, isCorrect);
      recordAnswer(currentQuestion.id, isCorrect, session.kind === 'drill' ? 'd' : 'p');
    },
    [session, currentItem, currentQuestion, isAnswered, recordSelection, recordAnswer]
  );

  const handleNext = useCallback(() => {
    if (!session || !isAnswered) return;
    advance();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [session, isAnswered, advance]);

  const hotkeys = useMemo(
    () => ({
      '1': () => !isAnswered && handleSelect(0),
      '2': () => !isAnswered && handleSelect(1),
      '3': () => !isAnswered && handleSelect(2),
      '4': () => !isAnswered && handleSelect(3),
      a: () => !isAnswered && handleSelect(0),
      b: () => !isAnswered && handleSelect(1),
      c: () => !isAnswered && handleSelect(2),
      d: () => !isAnswered && handleSelect(3),
      Enter: () => isAnswered && handleNext(),
    }),
    [isAnswered, handleSelect, handleNext]
  );

  useHotkeys(hotkeys, Boolean(currentQuestion));

  const mistakeCount = progress.mistakes.length;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top Bar: Speed-Run banner + Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Practice</h1>
          <p className="text-sm text-muted">
            Instant explanations, weighted toward unseen and missed questions.
          </p>
        </div>
        <Button size="sm" onClick={() => navigate('/practice/speed-run')}>
          <Zap className="h-4 w-4 text-road-yellow fill-road-yellow" /> 60s Sign Speed-Run
        </Button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Practice filter">
        {FILTERS.map((f) => {
          const active = !activeFamily && activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleFilterClick(f.id)}
              className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition ${
                active
                  ? 'border-asphalt bg-asphalt text-white shadow-xs'
                  : 'border-line bg-surface text-ink hover:border-muted/60'
              }`}
            >
              <span>{f.label}</span>
              {f.id === 'mistakes' && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none font-extrabold ${
                    active ? 'bg-white/20 text-white' : 'bg-sign-red/15 text-sign-red'
                  }`}
                >
                  {mistakeCount}
                </span>
              )}
            </button>
          );
        })}

        {activeFamily && LESSON_BY_ID[activeFamily] && (
          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-sign-red bg-sign-red/10 px-3.5 text-sm font-bold text-sign-red">
            Basic {LESSON_BY_ID[activeFamily].order}: {LESSON_BY_ID[activeFamily].title}
            <button
              type="button"
              aria-label="Clear topic filter"
              onClick={() => handleFilterClick('all')}
              className="ml-1 cursor-pointer rounded-full p-0.5 hover:bg-sign-red/15"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        )}

        {!activeFamily && (
          <div className="ml-auto flex items-center gap-1 rounded-full border border-line bg-surface p-0.5 text-xs font-bold">
            {([10, 20, 'all'] as SessionLength[]).map((len) => (
              <button
                key={String(len)}
                type="button"
                onClick={() => handleLengthClick(len)}
                className={`cursor-pointer rounded-full px-2.5 py-1.5 transition ${
                  length === len ? 'bg-surface-2 text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {len === 'all' ? 'All' : `${len}`}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty State */}
      {session && session.items.length === 0 && (
        <Card className="p-8 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-good" />
          <h2 className="mt-3 text-lg font-extrabold text-ink">
            {activeFilter === 'mistakes' ? 'No mistakes to review!' : 'No questions in this set'}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {activeFilter === 'mistakes'
              ? 'Questions you miss in practice or mock tests will automatically collect here until you answer them right twice in a row.'
              : 'Try switching to another filter above.'}
          </p>
          <div className="mt-5 flex justify-center gap-2.5">
            <Button variant="primary" onClick={() => handleFilterClick('all')}>
              Practise all questions
            </Button>
            <Button onClick={() => navigate('/mock')}>Try Mock Test</Button>
          </div>
        </Card>
      )}

      {/* Active Question */}
      {session && currentItem && currentQuestion && (
        <div className="space-y-3">
          <ProgressBar
            value={((session.cursor + (isAnswered ? 1 : 0)) / session.items.length) * 100}
            colorClass="bg-asphalt dark:bg-road-yellow"
          />

          <QuestionCard
            question={currentQuestion}
            order={currentItem.order}
            mode="practice"
            selectedIndex={chosenIdx}
            onSelect={handleSelect}
            metaRight={`Question ${session.cursor + 1} of ${session.items.length}`}
            footer={
              isAnswered && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-muted">
                    {showHints && (
                      <>
                        Press <Kbd>Enter</Kbd> to continue
                      </>
                    )}
                  </span>
                  <Button variant="primary" onClick={handleNext}>
                    {session.cursor + 1 < session.items.length ? 'Next question' : 'See summary'}{' '}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              )
            }
          />
        </div>
      )}

      {/* Session Complete Summary */}
      {session && session.items.length > 0 && session.cursor >= session.items.length && (
        <Card className="p-6 sm:p-8">
          {(() => {
            const correctCount = session.results.filter((r) => r === 1).length;
            const total = session.items.length;
            const pct = Math.round((correctCount / total) * 100);
            const missedCount = total - correctCount;

            return (
              <div>
                <Badge tone={pct >= 80 ? 'good' : pct >= 60 ? 'warn' : 'bad'}>
                  Round complete
                </Badge>
                <h2 className="mt-2 text-2xl font-extrabold text-ink">
                  You scored {correctCount} of {total} ({pct}%)
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {missedCount === 0
                    ? 'Clean sweep! Every question in this set was answered correctly.'
                    : `${missedCount} missed question${missedCount === 1 ? '' : 's'} saved to My Mistakes for follow-up.`}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Button
                    variant="primary"
                    onClick={() => launchDeck(activeFilter, activeFamily, length)}
                  >
                    <RotateCcw className="h-4 w-4" /> New round
                  </Button>
                  {mistakeCount > 0 && activeFilter !== 'mistakes' && (
                    <Button onClick={() => handleFilterClick('mistakes')}>
                      Review mistakes ({mistakeCount})
                    </Button>
                  )}
                  <Link to="/mock" className="no-underline">
                    <Button variant="secondary">Try Mock Test</Button>
                  </Link>
                </div>
              </div>
            );
          })()}
        </Card>
      )}
    </div>
  );
}
