import type { FamilyId, Question, SectionId } from '../types';
import { SIGN_QUESTIONS } from './signs';
import { RULES_QUESTIONS } from './rules';
import { INTERSECTION_QUESTIONS } from './rules.intersections';
import { CONTROLS_QUESTIONS } from './controls';

export const QUESTIONS: readonly Question[] = Object.freeze([
  ...SIGN_QUESTIONS,
  ...RULES_QUESTIONS,
  ...INTERSECTION_QUESTIONS,
  ...CONTROLS_QUESTIONS,
]);

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);

export const QUESTIONS_BY_SECTION: Record<SectionId, Question[]> = {
  signs: QUESTIONS.filter((q) => q.section === 'signs'),
  rules: QUESTIONS.filter((q) => q.section === 'rules'),
  controls: QUESTIONS.filter((q) => q.section === 'controls'),
};

export function questionsByFamily(family: FamilyId): Question[] {
  return QUESTIONS.filter((q) => q.family === family);
}
