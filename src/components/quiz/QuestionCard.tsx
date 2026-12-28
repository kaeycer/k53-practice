import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Check, X } from 'lucide-react';
import { LESSON_BY_ID } from '../../data/lessons';
import { SECTIONS } from '../../data/sections';
import type { Question } from '../../data/types';
import { getOrderedOptions } from '../../lib/deck';
import { usePrefsStore } from '../../state/prefsStore';
import { Visual } from '../../visuals/Visual';
import { Card, Kbd } from '../ui/primitives';

export interface QuestionCardProps {
  question: Question;
  order: number[];
  mode: 'practice' | 'exam' | 'review';
  selectedIndex: number | null;
  onSelect?: (optionIndex: number) => void;
  metaRight?: string;
  footer?: React.ReactNode;
}

export function QuestionCard({
  question,
  order,
  mode,
  selectedIndex,
  onSelect,
  metaRight,
  footer,
}: QuestionCardProps) {
  const showHints = usePrefsStore((s) => s.prefs.keyboardHints);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const options = getOrderedOptions(question, order);
  const correctDisplayIndex = order.indexOf(0);
  const isAnswered = selectedIndex !== null;
  const isCorrect = isAnswered && selectedIndex === correctDisplayIndex;
  const lesson = LESSON_BY_ID[question.family];

  useEffect(() => {
    if (mode !== 'review') {
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [question.id, mode]);

  return (
    <Card className="overflow-hidden">
      {question.visual && (
        <div className="flex min-h-[200px] items-center justify-center border-b border-line bg-surface-2 p-5 sm:p-6">
          <Visual visual={question.visual} />
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted">
          <span className="uppercase tracking-wide">{SECTIONS[question.section].name}</span>
          {metaRight && <span>{metaRight}</span>}
        </div>

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-2 text-lg leading-snug font-bold text-ink focus:outline-none sm:text-xl"
        >
          {question.prompt}
        </h2>

        <div
          className="mt-4 grid gap-2.5"
          role={mode === 'exam' ? 'radiogroup' : undefined}
          aria-label="Answer choices"
        >
          {options.map((text, idx) => {
            const isSelected = selectedIndex === idx;
            const isRightOption = idx === correctDisplayIndex;
            const showOutcome = (mode === 'practice' && isAnswered) || mode === 'review';

            let stateClasses =
              'border-line bg-bg text-ink hover:border-asphalt/50 hover:bg-surface-2/60';
            if (showOutcome) {
              if (isRightOption) {
                stateClasses = 'border-good bg-good/12 text-ink';
              } else if (isSelected && !isRightOption) {
                stateClasses = 'border-bad bg-bad/10 text-ink animate-shake';
              } else {
                stateClasses = 'border-line bg-bg/60 text-muted opacity-75';
              }
            } else if (mode === 'exam' && isSelected) {
              stateClasses = 'border-asphalt bg-asphalt/8 text-ink ring-2 ring-asphalt/20 dark:border-road-yellow dark:bg-road-yellow/12 dark:ring-road-yellow/30';
            }

            const disabled = mode === 'review' || (mode === 'practice' && isAnswered);

            return (
              <button
                key={idx}
                type="button"
                role={mode === 'exam' ? 'radio' : undefined}
                aria-checked={mode === 'exam' ? isSelected : undefined}
                disabled={disabled}
                onClick={() => onSelect?.(idx)}
                className={`group flex min-h-12 w-full items-start gap-3 rounded-xl border-[1.5px] px-3.5 py-3 text-left text-[15px] leading-snug transition-all duration-150 ${
                  disabled ? 'cursor-default' : 'cursor-pointer active:translate-y-px'
                } ${stateClasses}`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                    showOutcome && isRightOption
                      ? 'bg-good text-white'
                      : showOutcome && isSelected && !isRightOption
                        ? 'bg-bad text-white'
                        : mode === 'exam' && isSelected
                          ? 'bg-asphalt text-white dark:bg-road-yellow dark:text-asphalt'
                          : 'bg-line text-ink'
                  }`}
                >
                  {showOutcome && isRightOption ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  ) : showOutcome && isSelected && !isRightOption ? (
                    <X className="h-3.5 w-3.5" strokeWidth={3} />
                  ) : (
                    'ABCD'[idx]
                  )}
                </span>
                <span className="flex-1 pt-0.5 font-medium">{text}</span>
                {showHints && !disabled && <Kbd>{idx + 1}</Kbd>}
              </button>
            );
          })}
        </div>

        {/* Immediate feedback (Practice & Review) */}
        {((mode === 'practice' && isAnswered) || mode === 'review') && (
          <div className="mt-4 space-y-2.5" aria-live="polite">
            <div className="rounded-xl border-l-4 border-road-yellow bg-bg px-4 py-3 text-sm">
              <strong className={`block font-extrabold ${isCorrect ? 'text-good' : 'text-bad'}`}>
                {mode === 'review'
                  ? selectedIndex === null
                    ? 'Not answered'
                    : isCorrect
                      ? 'Answered correctly'
                      : 'Missed in this test'
                  : isCorrect
                    ? 'Correct.'
                    : 'Not quite.'}
              </strong>
              <p className="mt-1 text-ink/90">{question.explanation}</p>
            </div>

            {lesson && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-l-4 border-sign-red bg-bg px-4 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <strong className="block text-xs font-extrabold tracking-wide text-muted uppercase">
                    Basic {lesson.order}: {lesson.title}
                  </strong>
                  <p className="mt-0.5 text-ink/90">{lesson.summary}</p>
                </div>
                <Link
                  to={`/learn/${lesson.id}`}
                  className="shrink-0 text-xs font-bold text-sign-red hover:underline"
                >
                  Read basic →
                </Link>
              </div>
            )}
          </div>
        )}

        {footer && <div className="mt-5">{footer}</div>}
      </div>
    </Card>
  );
}
