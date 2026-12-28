import type { FamilyId, Lesson, SectionId } from '../types';
import { SIGN_LESSONS } from './signs.lessons';
import { RULES_LESSONS } from './rules.lessons';
import { CONTROLS_LESSONS } from './controls.lessons';

export const LESSONS: Lesson[] = [...SIGN_LESSONS, ...RULES_LESSONS, ...CONTROLS_LESSONS].sort(
  (a, b) => a.order - b.order
);

export const LESSON_BY_ID: Record<FamilyId, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.id, l])
) as Record<FamilyId, Lesson>;

export function lessonsBySection(section: SectionId): Lesson[] {
  return LESSONS.filter((l) => l.section === section);
}
