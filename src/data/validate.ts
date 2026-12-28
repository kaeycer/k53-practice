import { LESSON_BY_ID, LESSONS } from './lessons';
import { LEGACY_INDEX_TO_ID } from './legacyIndexMap';
import { QUESTION_BY_ID, QUESTIONS, QUESTIONS_BY_SECTION } from './questions';
import { SECTIONS } from './sections';
import { SPEED_RUN_SIGNS } from './speedrun';
import { SIGN_REGISTRY } from '../visuals/signs/registry';

export function validateData(): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const q of QUESTIONS) {
    if (seenIds.has(q.id)) errors.push(`Duplicate question id: ${q.id}`);
    seenIds.add(q.id);

    if (!LESSON_BY_ID[q.family]) {
      errors.push(`Question ${q.id} references unknown family: ${q.family}`);
    }

    if (q.distractors.includes(q.answer)) {
      errors.push(`Question ${q.id} has distractor equal to answer`);
    }

    if (q.visual?.kind === 'sign' && !SIGN_REGISTRY[q.visual.id]) {
      errors.push(`Question ${q.id} references unknown sign: ${q.visual.id}`);
    }
  }

  for (const l of LESSONS) {
    const count = QUESTIONS.filter((q) => q.family === l.id).length;
    if (count < 2) {
      errors.push(`Lesson ${l.id} has only ${count} questions`);
    }
    for (const v of l.visuals) {
      if (v.kind === 'sign' && !SIGN_REGISTRY[v.id]) {
        errors.push(`Lesson ${l.id} references unknown sign: ${v.id}`);
      }
    }
  }

  for (const sec of ['signs', 'rules', 'controls'] as const) {
    if (QUESTIONS_BY_SECTION[sec].length < SECTIONS[sec].mockCount) {
      errors.push(
        `Section ${sec} has ${QUESTIONS_BY_SECTION[sec].length} questions, needs at least ${SECTIONS[sec].mockCount}`
      );
    }
  }

  for (const [idx, id] of Object.entries(LEGACY_INDEX_TO_ID)) {
    if (!QUESTION_BY_ID[id]) {
      errors.push(`Legacy index ${idx} maps to missing question id ${id}`);
    }
  }

  for (const s of SPEED_RUN_SIGNS) {
    if (!SIGN_REGISTRY[s.signId]) {
      errors.push(`Speed-run entry references unknown sign: ${s.signId}`);
    }
  }

  return errors;
}
