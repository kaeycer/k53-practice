import { LESSONS } from '../data/lessons';
import { QUESTION_BY_ID, QUESTIONS_BY_SECTION } from '../data/questions';
import { DISPLAY_SECTION_ORDER, SECTIONS } from '../data/sections';
import type { FamilyId, SectionId } from '../data/types';
import type { FinishedMock } from '../state/mockStore';
import type { ProgressV2 } from '../state/progressStore';
import { getFamilyMastery } from './mastery';

export interface SectionReadiness {
  section: SectionId;
  rollingAccuracy: number | null; // 0..100 over last 50
  coverage: number; // 0..100
  score: number; // 0..100 blended
  attempts: number;
  seenCount: number;
  totalCount: number;
  passPct: number;
}

export type ReadinessLabel =
  | 'Not enough data yet'
  | 'Getting started'
  | 'Building up'
  | 'Nearly ready'
  | 'Test ready';

export interface WeakFamily {
  family: FamilyId;
  title: string;
  section: SectionId;
  accuracy: number | null;
  reason: 'low-accuracy' | 'unseen';
}

export interface ReadinessSummary {
  score: number | null; // null if < 30 total answers
  totalAnswers: number;
  label: ReadinessLabel;
  sections: Record<SectionId, SectionReadiness>;
  weakestFamilies: WeakFamily[];
  studyStreakDays: number;
}

export function computeSectionReadiness(
  section: SectionId,
  progress: ProgressV2
): SectionReadiness {
  const qs = QUESTIONS_BY_SECTION[section];
  const totalCount = qs.length;
  let seenCount = 0;
  for (const q of qs) {
    if ((progress.questions[q.id]?.seen ?? 0) > 0) seenCount++;
  }

  const sectionLog = progress.log
    .filter(([qid]) => QUESTION_BY_ID[qid]?.section === section)
    .slice(-50);

  const attempts = sectionLog.length;
  let rollingAccuracy: number | null = null;
  if (attempts > 0) {
    rollingAccuracy = Math.round(
      (sectionLog.reduce((sum, [, ok]) => sum + ok, 0) / attempts) * 100
    );
  } else if (progress.legacy?.sectionTotals[section]?.[1]) {
    const [r, t] = progress.legacy.sectionTotals[section];
    rollingAccuracy = Math.round((r / t) * 100);
  }

  const coverage = totalCount > 0 ? Math.round((seenCount / totalCount) * 100) : 0;
  const score =
    rollingAccuracy !== null ? Math.round(0.7 * rollingAccuracy + 0.3 * coverage) : 0;

  return {
    section,
    rollingAccuracy,
    coverage,
    score,
    attempts,
    seenCount,
    totalCount,
    passPct: SECTIONS[section].passPct,
  };
}

export function computeStudyStreak(activity: Record<string, number>): number {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 60; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    if ((activity[key] ?? 0) > 0) {
      streak++;
    } else if (i > 0) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function computeReadiness(
  progress: ProgressV2,
  mockHistory: FinishedMock[]
): ReadinessSummary {
  const sections = Object.fromEntries(
    DISPLAY_SECTION_ORDER.map((s) => [s, computeSectionReadiness(s, progress)])
  ) as Record<SectionId, SectionReadiness>;

  const totalAnswers = progress.log.length;
  const studyStreakDays = computeStudyStreak(progress.activity);

  // Weakest families
  const familyStats = LESSONS.map((l) => ({
    lesson: l,
    mastery: getFamilyMastery(l.id, progress),
  }));

  const weakScored: WeakFamily[] = familyStats
    .filter((f) => f.mastery.attempts >= 3 && (f.mastery.rollingAccuracy ?? 100) < 85)
    .sort((a, b) => (a.mastery.rollingAccuracy ?? 0) - (b.mastery.rollingAccuracy ?? 0))
    .map((f) => ({
      family: f.lesson.id,
      title: f.lesson.title,
      section: f.lesson.section,
      accuracy: f.mastery.rollingAccuracy,
      reason: 'low-accuracy',
    }));

  const unseenWeak: WeakFamily[] =
    totalAnswers >= 30
      ? familyStats
          .filter((f) => f.mastery.seenCount === 0)
          .map((f) => ({
            family: f.lesson.id,
            title: f.lesson.title,
            section: f.lesson.section,
            accuracy: null,
            reason: 'unseen',
          }))
      : [];

  const weakestFamilies = [...weakScored, ...unseenWeak].slice(0, 3);

  if (totalAnswers < 30) {
    return {
      score: null,
      totalAnswers,
      label: 'Not enough data yet',
      sections,
      weakestFamilies,
      studyStreakDays,
    };
  }

  // Weighted average (28 signs, 28 rules, 8 controls)
  const weighted =
    (sections.signs.score * 28 + sections.rules.score * 28 + sections.controls.score * 8) / 64;

  // Cap at weakest section + 10 (every section must pass separately in the real test)
  const weakestScore = Math.min(
    sections.signs.score,
    sections.rules.score,
    sections.controls.score
  );
  let score = Math.min(weighted, weakestScore + 10);

  // Recent mock bonus (up to +5)
  const recentMocks = mockHistory.slice(0, 2);
  const passedCount = recentMocks.filter((m) => m.passed).length;
  score += passedCount * 2.5;

  // Light speed-run sign bonus (up to +3)
  if (progress.speedRun.best >= 15) {
    score += Math.min(3, Math.floor(progress.speedRun.best / 8));
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  const allSectionsComfortablyPassing = DISPLAY_SECTION_ORDER.every(
    (s) => (sections[s].rollingAccuracy ?? 0) >= SECTIONS[s].passPct + 5
  );

  let label: ReadinessLabel;
  if (score >= 85 && allSectionsComfortablyPassing) {
    label = 'Test ready';
  } else if (score >= 70) {
    label = 'Nearly ready';
  } else if (score >= 45) {
    label = 'Building up';
  } else {
    label = 'Getting started';
  }

  return {
    score,
    totalAnswers,
    label,
    sections,
    weakestFamilies,
    studyStreakDays,
  };
}
