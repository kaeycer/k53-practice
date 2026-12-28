import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { LESSON_BY_ID, LESSONS, lessonsBySection } from '../../data/lessons';
import { questionsByFamily } from '../../data/questions';
import { DISPLAY_SECTION_ORDER, SECTIONS } from '../../data/sections';
import type { FamilyId, MasteryStatus } from '../../data/types';
import { getAllFamilyMastery } from '../../lib/mastery';
import { RichText } from '../../lib/richText';
import { useProgressStore } from '../../state/progressStore';
import { Visual } from '../../visuals/Visual';
import { Badge, Button, Card } from '../../components/ui/primitives';

function MasteryBadge({ status }: { status: MasteryStatus }) {
  if (status === 'mastered') {
    return (
      <Badge tone="good">
        <CheckCircle2 className="h-3 w-3" /> Mastered
      </Badge>
    );
  }
  if (status === 'learning') {
    return (
      <Badge tone="warn">
        <Sparkles className="h-3 w-3" /> Learning
      </Badge>
    );
  }
  return (
    <Badge tone="neutral">
      <Circle className="h-3 w-3" /> New
    </Badge>
  );
}

export function LearnView() {
  const { lessonId } = useParams<{ lessonId?: string }>();
  const navigate = useNavigate();
  const progress = useProgressStore((s) => s.data);
  const recordLessonOpened = useProgressStore((s) => s.recordLessonOpened);
  const [transmission, setTransmission] = useState<'manual' | 'auto'>('manual');

  const masteryMap = useMemo(() => getAllFamilyMastery(progress), [progress]);
  const selectedLesson = lessonId ? LESSON_BY_ID[lessonId as FamilyId] : undefined;

  useEffect(() => {
    if (selectedLesson) {
      recordLessonOpened(selectedLesson.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedLesson?.id, recordLessonOpened]);

  if (selectedLesson) {
    const qCount = questionsByFamily(selectedLesson.id).length;
    const mastery = masteryMap[selectedLesson.id];
    const idx = LESSONS.findIndex((l) => l.id === selectedLesson.id);
    const prevLesson = idx > 0 ? LESSONS[idx - 1] : null;
    const nextLesson = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;

    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-muted no-underline hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> All 21 Basics
          </Link>
          <MasteryBadge status={mastery.status} />
        </div>

        <Card className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide text-muted uppercase">
            <span>
              Basic {selectedLesson.order} of {LESSONS.length}
            </span>
            <span>·</span>
            <span>{SECTIONS[selectedLesson.section].name}</span>
            <span>·</span>
            <span>{qCount} questions</span>
          </div>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {selectedLesson.title}
          </h1>
          <p className="mt-2 text-base font-medium text-muted">{selectedLesson.summary}</p>

          {/* Visuals */}
          {selectedLesson.visuals.length > 0 && (
            <div className="mt-5 rounded-xl border border-line bg-surface-2 p-4">
              {selectedLesson.interactive === 'cockpit' ? (
                <Visual
                  visual={selectedLesson.visuals[0]}
                  interactive
                  transmission={transmission}
                  onTransmissionChange={setTransmission}
                />
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-4">
                  {selectedLesson.visuals.map((v, i) => (
                    <Visual
                      key={i}
                      visual={v}
                      compact={selectedLesson.visuals.length > 2 && v.kind === 'sign'}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Lesson bullets */}
          <ul className="mt-5 space-y-2.5 pl-5 text-[15.5px] leading-relaxed text-ink/90 list-disc">
            {selectedLesson.body.map((line, i) => (
              <li key={i}>
                <RichText text={line} />
              </li>
            ))}
          </ul>

          {/* Primary Action */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <div className="text-xs text-muted">
              {mastery.seenCount > 0 ? (
                <>
                  Mastered <strong>{mastery.knownCount}</strong> of{' '}
                  <strong>{mastery.totalCount}</strong> questions in this topic
                </>
              ) : (
                'Not practised yet'
              )}
            </div>
            <Button
              variant="primary"
              onClick={() => navigate(`/practice?family=${selectedLesson.id}`)}
            >
              Practise these {qCount} questions <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>

        {/* Prev / Next Lesson */}
        <div className="flex items-center justify-between gap-3">
          {prevLesson ? (
            <Button size="sm" onClick={() => navigate(`/learn/${prevLesson.id}`)}>
              <ArrowLeft className="h-4 w-4" /> Basic {prevLesson.order}
            </Button>
          ) : (
            <span />
          )}
          {nextLesson && (
            <Button size="sm" onClick={() => navigate(`/learn/${nextLesson.id}`)}>
              Basic {nextLesson.order}: {nextLesson.title.slice(0, 22)}
              {nextLesson.title.length > 22 ? '…' : ''} <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    );
  }

  // Overview grid (Progressive Disclosure)
  const masteredCount = LESSONS.filter((l) => masteryMap[l.id].status === 'mastered').length;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Learn the K53 Basics
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            Learn what the shapes, colours, lines, and controls mean first — then every new question becomes something you can work out, not memorise.
          </p>
        </div>
        <Badge tone={masteredCount === LESSONS.length ? 'good' : 'brand'}>
          {masteredCount} / {LESSONS.length} Mastered
        </Badge>
      </div>

      {DISPLAY_SECTION_ORDER.map((secId) => {
        const secLessons = lessonsBySection(secId);
        return (
          <section key={secId} className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-extrabold tracking-wide text-muted uppercase">
                {SECTIONS[secId].name} ({secLessons.length})
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {secLessons.map((lesson) => {
                const mastery = masteryMap[lesson.id];
                const qCount = questionsByFamily(lesson.id).length;

                return (
                  <Link
                    key={lesson.id}
                    to={`/learn/${lesson.id}`}
                    className="group block no-underline"
                  >
                    <Card className="flex h-full flex-col justify-between p-4 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-asphalt/45 group-hover:shadow-sm">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-muted">
                            BASIC {lesson.order}
                          </span>
                          <MasteryBadge status={mastery.status} />
                        </div>
                        <h3 className="mt-2 text-base font-extrabold text-ink group-hover:text-sign-red">
                          {lesson.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                          {lesson.summary}
                        </p>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between border-t border-line pt-2.5 text-xs font-semibold text-muted">
                        <span>{qCount} questions</span>
                        <span className="text-sign-red">Open →</span>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
