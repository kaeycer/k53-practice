import { Link, useNavigate } from 'react-router';
import { Clock, ClipboardCheck, Play, ShieldCheck, Trash2 } from 'lucide-react';
import { MOCK_SECTION_ORDER, SECTIONS } from '../../data/sections';
import { formatClock, formatDurationShort, formatRelativeDate } from '../../lib/time';
import { useMockStore } from '../../state/mockStore';
import { Badge, Button, Card } from '../../components/ui/primitives';

export function MockView() {
  const navigate = useNavigate();
  const active = useMockStore((s) => s.data.active);
  const history = useMockStore((s) => s.data.history);
  const startMock = useMockStore((s) => s.startMock);
  const abandonMock = useMockStore((s) => s.abandonMock);

  const handleStart = () => {
    startMock();
    navigate('/mock/test');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          eNaTIS Mock Test
        </h1>
        <p className="mt-1 text-sm text-muted">
          Exam-realistic 64-question simulation grouped into the 3 official K53 sections.
        </p>
      </div>

      {/* Active test resume banner */}
      {active && (
        <Card className="border-road-yellow bg-road-yellow/12 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Badge tone="warn">Exam in progress</Badge>
              <h2 className="mt-1.5 text-lg font-extrabold text-ink">
                Question {active.cursor + 1} of {active.items.length}
              </h2>
              <p className="text-xs text-muted">
                {active.answers.filter((a) => a !== null).length} answered ·{' '}
                {formatClock(Math.max(0, active.endsAt - Date.now()))} left
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => navigate('/mock/test')}>
                <Play className="h-4 w-4 fill-current" /> Resume Exam
              </Button>
              <Button size="sm" onClick={abandonMock}>
                <Trash2 className="h-4 w-4" /> Discard
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Format overview card */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-ink">Real Code B Exam Rules</h2>
          <Badge tone="brand">
            <Clock className="h-3.5 w-3.5" /> 60 minutes
          </Badge>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {MOCK_SECTION_ORDER.map((secId, idx) => {
            const sec = SECTIONS[secId];
            return (
              <div key={secId} className="rounded-xl border border-line bg-bg p-3.5">
                <span className="text-[11px] font-extrabold text-muted uppercase">
                  Section {idx + 1}
                </span>
                <p className="mt-0.5 text-sm font-extrabold text-ink">{sec.name}</p>
                <p className="mt-1 text-xs text-muted">
                  <strong>{sec.mockCount}</strong> questions · Pass:{' '}
                  <strong className="text-good">{sec.passMark}</strong> ({sec.passPct}%)
                </p>
              </div>
            );
          })}
        </div>

        <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-muted">
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-good" />
            <span>
              You must pass <strong>every section independently</strong> — failing even one section fails the test.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-info-blue" />
            <span>
              No hints during the exam. Skip, flag for review, and jump between all 64 questions before submitting.
            </span>
          </li>
        </ul>

        <div className="mt-5">
          <Button variant="primary" size="lg" onClick={handleStart}>
            <Play className="h-4 w-4 fill-current" />
            {active ? 'Start fresh Mock Test' : 'Start 64-Question Mock Test'}
          </Button>
        </div>
      </Card>

      {/* Attempt History */}
      <Card className="p-5 sm:p-6">
        <h2 className="text-sm font-extrabold tracking-wide text-muted uppercase">
          Past Attempts ({history.length})
        </h2>

        {history.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            Completed mock tests will appear here with full per-attempt mistake reviews.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-line">
            {history.map((attempt) => {
              const right =
                attempt.sections.controls.correct +
                attempt.sections.signs.correct +
                attempt.sections.rules.correct;
              const usedMs = attempt.finishedAt - attempt.startedAt;

              return (
                <Link
                  key={attempt.id}
                  to={`/mock/results/${attempt.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 no-underline hover:opacity-85"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-extrabold text-ink">{right} / 64</span>
                      <Badge tone={attempt.passed ? 'good' : 'bad'}>
                        {attempt.passed ? 'Passed' : 'Not yet'}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">
                      Controls {attempt.sections.controls.correct}/8 · Signs{' '}
                      {attempt.sections.signs.correct}/28 · Rules {attempt.sections.rules.correct}
                      /28 · {formatDurationShort(usedMs)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted">{formatRelativeDate(attempt.finishedAt)}</p>
                    <span className="text-xs font-bold text-sign-red">Review →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
