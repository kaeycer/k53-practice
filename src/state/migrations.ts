import { LEGACY_INDEX_TO_ID } from '../data/legacyIndexMap';
import { QUESTION_BY_ID } from '../data/questions';
import type { SectionId } from '../data/types';
import type { ProgressV2 } from './progressStore';
import { readJson, removeKey, STORAGE_KEYS } from './storage';

export function migrateLegacyInto(base: ProgressV2): { progress: ProgressV2; migrated: boolean } {
  if (typeof window === 'undefined') return { progress: base, migrated: false };

  const rawMistakes = readJson<number[] | null>(STORAGE_KEYS.legacyMistakes, null);
  const rawStats = readJson<Record<SectionId, [number, number]> | null>(
    STORAGE_KEYS.legacyStats,
    null
  );

  if (!rawMistakes && !rawStats) {
    return { progress: base, migrated: false };
  }

  const next: ProgressV2 = {
    ...base,
    questions: { ...base.questions },
    mistakes: [...base.mistakes],
  };

  if (Array.isArray(rawMistakes)) {
    const seen = new Set(next.mistakes);
    for (const idx of rawMistakes) {
      const id = LEGACY_INDEX_TO_ID[idx];
      if (id && QUESTION_BY_ID[id] && !seen.has(id)) {
        seen.add(id);
        next.mistakes.push(id);
        const existing = next.questions[id];
        next.questions[id] = existing
          ? { ...existing, streak: 0 }
          : { seen: 1, correct: 0, streak: 0, recent: '0', lastAt: Date.now() };
      }
    }
  }

  if (rawStats && typeof rawStats === 'object') {
    next.legacy = {
      sectionTotals: {
        signs: Array.isArray(rawStats.signs) ? rawStats.signs : [0, 0],
        rules: Array.isArray(rawStats.rules) ? rawStats.rules : [0, 0],
        controls: Array.isArray(rawStats.controls) ? rawStats.controls : [0, 0],
      },
    };
  }

  next.updatedAt = Date.now();
  removeKey(STORAGE_KEYS.legacyMistakes);
  removeKey(STORAGE_KEYS.legacyStats);

  return { progress: next, migrated: true };
}
