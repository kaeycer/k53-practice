import { QUESTIONS, QUESTIONS_BY_SECTION, questionsByFamily } from '../data/questions';
import { MOCK_SECTION_ORDER, SECTIONS } from '../data/sections';
import { SPEED_RUN_SIGNS, type SpeedRunEntry } from '../data/speedrun';
import type { FamilyId, Question, SectionId } from '../data/types';
import type { ProgressV2 } from '../state/progressStore';
import type { DeckItem } from '../state/sessionStore';
import { isQuestionKnown } from './mastery';
import { createRng, shuffle } from './random';

export function makeOptionOrder(rng: () => number = Math.random): [number, number, number, number] {
  return shuffle([0, 1, 2, 3] as const, rng) as [number, number, number, number];
}

export function getOrderedOptions(question: Question, order: number[]): string[] {
  const all = [question.answer, ...question.distractors];
  return order.map((idx) => all[idx]);
}

/**
 * Exam-realistic eNaTIS mock deck:
 * Grouped into 3 sections (Controls 8 -> Signs 28 -> Rules 28),
 * with questions randomised inside each section.
 */
export function buildMockDeck(seed: number): DeckItem[] {
  const rng = createRng(seed);
  const deck: DeckItem[] = [];

  for (const section of MOCK_SECTION_ORDER) {
    const count = SECTIONS[section].mockCount;
    const pool = shuffle(QUESTIONS_BY_SECTION[section], rng).slice(0, count);
    for (const q of pool) {
      deck.push({ qid: q.id, order: makeOptionOrder(rng) });
    }
  }

  return deck;
}

export interface PracticeDeckOptions {
  filter: 'all' | SectionId | 'mistakes';
  family?: FamilyId;
  length: 10 | 20 | 'all';
  progress: ProgressV2;
  seed?: number;
}

/**
 * Weighted practice deck:
 * Priority: 1) active mistakes / recently wrong, 2) unseen, 3) learning, 4) mastered.
 * Shuffled within each bucket so every session feels fresh.
 */
export function buildPracticeDeck(opts: PracticeDeckOptions): DeckItem[] {
  const rng = opts.seed !== undefined ? createRng(opts.seed) : Math.random;
  let pool: Question[];

  if (opts.family) {
    pool = questionsByFamily(opts.family);
  } else if (opts.filter === 'all') {
    pool = [...QUESTIONS];
  } else if (opts.filter === 'mistakes') {
    const mistakeSet = new Set(opts.progress.mistakes);
    pool = QUESTIONS.filter((q) => mistakeSet.has(q.id));
  } else {
    pool = [...QUESTIONS_BY_SECTION[opts.filter]];
  }

  const mistakeSet = new Set(opts.progress.mistakes);
  const mistakesBucket: Question[] = [];
  const unseenBucket: Question[] = [];
  const learningBucket: Question[] = [];
  const masteredBucket: Question[] = [];

  for (const q of pool) {
    const qp = opts.progress.questions[q.id];
    if (mistakeSet.has(q.id)) {
      mistakesBucket.push(q);
    } else if (!qp || qp.seen === 0) {
      unseenBucket.push(q);
    } else if (isQuestionKnown(qp)) {
      masteredBucket.push(q);
    } else {
      learningBucket.push(q);
    }
  }

  const ordered = [
    ...shuffle(mistakesBucket, rng),
    ...shuffle(unseenBucket, rng),
    ...shuffle(learningBucket, rng),
    ...shuffle(masteredBucket, rng),
  ];

  const sliced = opts.length === 'all' ? ordered : ordered.slice(0, opts.length);
  return sliced.map((q) => ({ qid: q.id, order: makeOptionOrder(rng) }));
}

export interface SpeedRunRound {
  entry: SpeedRunEntry;
  options: string[];
  correctIndex: number;
}

export function buildSpeedRunRound(excludeSignId?: string): SpeedRunRound {
  const candidates = SPEED_RUN_SIGNS.filter((s) => s.signId !== excludeSignId);
  const entry = candidates[Math.floor(Math.random() * candidates.length)];

  // Prefer distractors from the same category so shape alone doesn't give it away
  const sameCategory = shuffle(
    SPEED_RUN_SIGNS.filter((s) => s.signId !== entry.signId && s.category === entry.category)
  );
  const otherCategory = shuffle(
    SPEED_RUN_SIGNS.filter((s) => s.signId !== entry.signId && s.category !== entry.category)
  );

  const distractors = [...sameCategory, ...otherCategory].slice(0, 3).map((s) => s.label);
  const options = shuffle([entry.label, ...distractors]);
  return {
    entry,
    options,
    correctIndex: options.indexOf(entry.label),
  };
}
