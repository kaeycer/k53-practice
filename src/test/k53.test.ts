import { describe, expect, it } from 'vitest';
import { LEGACY_INDEX_TO_ID } from '../data/legacyIndexMap';
import { QUESTION_BY_ID, QUESTIONS, QUESTIONS_BY_SECTION } from '../data/questions';
import { MOCK_SECTION_ORDER, SECTIONS } from '../data/sections';
import { validateData } from '../data/validate';
import { buildMockDeck } from '../lib/deck';
import { getFamilyMastery } from '../lib/mastery';
import { computeReadiness } from '../lib/readiness';
import { scoreMockAttempt } from '../lib/scoring';
import { createEmptyProgress } from '../state/progressStore';

describe('K53 Data & Integrity', () => {
  it('passes all data validation checks', () => {
    expect(validateData()).toEqual([]);
  });

  it('has expanded question pools (60 signs, 66 rules, 28 controls)', () => {
    expect(QUESTIONS_BY_SECTION.signs.length).toBeGreaterThanOrEqual(60);
    expect(QUESTIONS_BY_SECTION.rules.length).toBeGreaterThanOrEqual(60);
    expect(QUESTIONS_BY_SECTION.controls.length).toBeGreaterThanOrEqual(28);
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(150);
  });

  it('maps all 106 legacy question indices to valid stable IDs', () => {
    expect(Object.keys(LEGACY_INDEX_TO_ID).length).toBe(106);
    for (let i = 0; i < 106; i++) {
      const id = LEGACY_INDEX_TO_ID[i];
      expect(id).toBeTruthy();
      expect(QUESTION_BY_ID[id]).toBeDefined();
    }
  });
});

describe('eNaTIS Grouped Mock Test Deck & Scoring', () => {
  it('groups 64 questions into 3 sections (8 Controls, 28 Signs, 28 Rules) with no duplicates', () => {
    const deck = buildMockDeck(12345);
    expect(deck.length).toBe(64);

    const uniqueIds = new Set(deck.map((d) => d.qid));
    expect(uniqueIds.size).toBe(64);

    let offset = 0;
    for (const sec of MOCK_SECTION_ORDER) {
      const count = SECTIONS[sec].mockCount;
      const slice = deck.slice(offset, offset + count);
      for (const item of slice) {
        expect(QUESTION_BY_ID[item.qid].section).toBe(sec);
      }
      offset += count;
    }
  });

  it('requires every section to pass independently', () => {
    const deck = buildMockDeck(42);
    // Answer all controls wrong, all signs and rules right
    const answers = deck.map((it) => {
      const q = QUESTION_BY_ID[it.qid];
      const rightIdx = it.order.indexOf(0);
      const wrongIdx = it.order.findIndex((o) => o !== 0);
      return q.section === 'controls' ? wrongIdx : rightIdx;
    });

    const scored = scoreMockAttempt(deck, answers);
    expect(scored.sections.signs.passed).toBe(true);
    expect(scored.sections.rules.passed).toBe(true);
    expect(scored.sections.controls.passed).toBe(false);
    expect(scored.passed).toBe(false);
  });
});

describe('Mastery & Readiness', () => {
  it('marks an unseen family as new and requires 30 answers for readiness', () => {
    const progress = createEmptyProgress();
    expect(getFamilyMastery('control', progress).status).toBe('new');
    expect(computeReadiness(progress, []).score).toBeNull();
  });
});
