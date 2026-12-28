import { LESSONS } from '../data/lessons';
import { QUESTION_BY_ID, questionsByFamily } from '../data/questions';
import type { FamilyId, MasteryStatus } from '../data/types';
import type { ProgressV2, QuestionProgress } from '../state/progressStore';

export function isQuestionKnown(qp: QuestionProgress | undefined): boolean {
  if (!qp) return false;
  if (qp.streak >= 2) return true;
  if (qp.recent.length >= 3 && qp.recent.slice(-3) === '111') return true;
  return false;
}

export interface FamilyMastery {
  family: FamilyId;
  status: MasteryStatus;
  seenCount: number;
  knownCount: number;
  totalCount: number;
  rollingAccuracy: number | null; // 0..100 over last 20 answers
  attempts: number;
}

export function getFamilyMastery(family: FamilyId, progress: ProgressV2): FamilyMastery {
  const qs = questionsByFamily(family);
  const totalCount = qs.length;
  let seenCount = 0;
  let knownCount = 0;

  for (const q of qs) {
    const qp = progress.questions[q.id];
    if (qp && qp.seen > 0) seenCount++;
    if (isQuestionKnown(qp)) knownCount++;
  }

  const familyLog = progress.log
    .filter(([qid]) => QUESTION_BY_ID[qid]?.family === family)
    .slice(-20);

  const attempts = familyLog.length;
  const rollingAccuracy =
    attempts > 0
      ? Math.round((familyLog.reduce((acc, [, ok]) => acc + ok, 0) / attempts) * 100)
      : null;

  let status: MasteryStatus = 'new';
  if (seenCount > 0) {
    const knownShare = totalCount > 0 ? knownCount / totalCount : 0;
    if (knownShare >= 0.8 && (rollingAccuracy ?? 0) >= 85) {
      status = 'mastered';
    } else {
      status = 'learning';
    }
  }

  return {
    family,
    status,
    seenCount,
    knownCount,
    totalCount,
    rollingAccuracy,
    attempts,
  };
}

export function getAllFamilyMastery(progress: ProgressV2): Record<FamilyId, FamilyMastery> {
  return Object.fromEntries(
    LESSONS.map((l) => [l.id, getFamilyMastery(l.id, progress)])
  ) as Record<FamilyId, FamilyMastery>;
}
