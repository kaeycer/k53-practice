import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUESTION_BY_ID } from '../../data/questions';
import { MOCK_SECTION_ORDER, SECTIONS } from '../../data/sections';
import { formatDurationShort } from '../../lib/time';
import { useMockStore } from '../../state/mockStore';
import { QuestionCard } from '../../components/quiz/QuestionCard';
import { Badge, Button, Card } from '../../components/ui/primitives';

export function MockResultsView() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const history = useMockStore((s) => s.data.history);
  const startMock = useMockStore((s) => s.startMock);

  const attempt = history.find((h) => h.id === attemptId) ?? history[0];
  const [reviewFilter, setReviewFilter] = useState<'missed' | 'flagged' | 'all'>('missed');

  if (!attempt) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center">
        <p className="text-sm text-muted">Mock test result not found.</p>
        <div className="mt-4">
          <Button variant="primary" onClick={() => navigate('/mock')}>
            Back to Mock Tests
          </Button>
        </div>
      </Card>
    );
  }

  const totalCorrect =
    attempt.sections.controls.correct +
    attempt.sections.signs.correct +
    attempt.sections.rules.correct;
  const duration = attempt.finishedAt - attempt.startedAt;

  const missedItems = attempt.items
    .map((it, idx) => ({ ...it, num: idx + 1 }))
    .filter((it) => it.chosen === null || it.order[it.chosen] !== 0);
  const flaggedItems = attempt.items
    .map((it, idx) => ({ ...it, num: idx + 1 }))
    .filter((it) => it.flagged);
  const allItems = attempt.items.map((it, idx) => ({ ...it, num: idx + 1 }));

  const displayed =
    reviewFilter === 'missed'
      ? missedItems
      : reviewFilter === 'flagged'
        ? flaggedItems
        : allItems;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/mock"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-muted no-underline hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Mock Tests
      </Link>

      {/* Scoreboard */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge tone={attempt.passed ? 'good' : 'bad'}>
              {attempt.passed ? 'Passed' : 'Not yet passed'}
            </Badge>
            <h1 className="mt-2 text-3xl font-extrabold text-ink">
              {attempt.passed ? 'Well done — you passed!' : 'Keep going — almost there'}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {totalCorrect} of 64 correct · Completed in {formatDurationShort(duration)}
              {attempt.timedOut ? ' (time expired)' : ''}
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => {
              startMock();
              navigate('/mock/test');
            }}
          >
            <RotateCcw className="h-4 w-4" /> New Mock Test
          </Button>
        </div>

        <div className="mt-6 divide-y divide-line border-t border-line">
          {MOCK_SECTION_ORDER.map((secId) => {
            const sec = SECTIONS[secId];
            const res = attempt.sections[secId];
            return (
              <div key={secId} className="flex items-center justify-between gap-4 py-3.5">
                <div>
                  <p className="text-sm font-extrabold text-ink">{sec.name}</p>
                  <p className="text-xs text-muted">
                    Pass mark: {res.need} of {res.total} ({sec.passPct}%)
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-lg font-extrabold ${res.passed ? 'text-good' : 'text-bad'}`}
                  >
                    {res.correct} / {res.total}
                  </span>
                  {res.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-good" />
                  ) : (
                    <XCircle className="h-5 w-5 text-bad" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Attempt-Specific Question Review */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-ink">Attempt Review</h2>
          <div className="flex gap-1.5">
            {(
              [
                { id: 'missed', label: `Missed (${missedItems.length})` },
                { id: 'flagged', label: `Flagged (${flaggedItems.length})` },
                { id: 'all', label: `All (${allItems.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`min-h-9 cursor-pointer rounded-full border px-3.5 text-xs font-bold transition ${
                  reviewFilter === tab.id
                    ? 'border-asphalt bg-asphalt text-white'
                    : 'border-line bg-surface text-ink hover:border-muted/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {displayed.length === 0 ? (
          <Card className="p-6 text-center text-sm text-muted">
            {reviewFilter === 'missed'
              ? 'Zero missed questions in this mock test — perfect score!'
              : 'No questions match this filter.'}
          </Card>
        ) : (
          <div className="space-y-4">
            {displayed.map((item) => {
              const q = QUESTION_BY_ID[item.qid];
              if (!q) return null;
              return (
                <QuestionCard
                  key={`${attempt.id}-${item.num}`}
                  question={q}
                  order={item.order}
                  mode="review"
                  selectedIndex={item.chosen}
                  metaRight={`Question ${item.num} of 64${item.flagged ? ' · Flagged' : ''}`}
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
