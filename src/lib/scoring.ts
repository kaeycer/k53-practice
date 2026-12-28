import { QUESTION_BY_ID } from '../data/questions';
import { MOCK_SECTION_ORDER, SECTIONS } from '../data/sections';
import type { SectionId } from '../data/types';
import type { DeckItem } from '../state/sessionStore';

export interface SectionScore {
  correct: number;
  total: number;
  need: number;
  passed: boolean;
}

export interface MockScoreResult {
  sections: Record<SectionId, SectionScore>;
  passed: boolean;
  totalCorrect: number;
  totalQuestions: number;
}

export function scoreMockAttempt(
  items: DeckItem[],
  answers: Array<number | null>
): MockScoreResult {
  const counts: Record<SectionId, { correct: number; total: number }> = {
    controls: { correct: 0, total: 0 },
    signs: { correct: 0, total: 0 },
    rules: { correct: 0, total: 0 },
  };

  items.forEach((item, idx) => {
    const q = QUESTION_BY_ID[item.qid];
    if (!q) return;
    counts[q.section].total += 1;
    const chosenDisplayIdx = answers[idx];
    if (chosenDisplayIdx !== null && item.order[chosenDisplayIdx] === 0) {
      counts[q.section].correct += 1;
    }
  });

  const sections = {} as Record<SectionId, SectionScore>;
  let passed = true;
  let totalCorrect = 0;
  let totalQuestions = 0;

  for (const sec of MOCK_SECTION_ORDER) {
    const need = SECTIONS[sec].passMark;
    const { correct, total } = counts[sec];
    const secPassed = correct >= need;
    if (!secPassed) passed = false;
    totalCorrect += correct;
    totalQuestions += total;
    sections[sec] = { correct, total, need, passed: secPassed };
  }

  return { sections, passed, totalCorrect, totalQuestions };
}
