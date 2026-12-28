import { create } from 'zustand';
import { MOCK_DURATION_MS } from '../data/sections';
import type { SectionId } from '../data/types';
import { buildMockDeck } from '../lib/deck';
import { randomSeed } from '../lib/random';
import { scoreMockAttempt, type SectionScore } from '../lib/scoring';
import type { DeckItem } from './sessionStore';
import { readJson, STORAGE_KEYS, writeJson } from './storage';

export interface ActiveMock {
  id: string;
  seed: number;
  startedAt: number;
  endsAt: number;
  items: DeckItem[];
  answers: Array<number | null>;
  flags: boolean[];
  cursor: number;
}

export interface FinishedMock {
  id: string;
  startedAt: number;
  finishedAt: number;
  timedOut: boolean;
  sections: Record<SectionId, SectionScore>;
  passed: boolean;
  items: Array<{
    qid: string;
    order: [number, number, number, number];
    chosen: number | null;
    flagged: boolean;
  }>;
}

export interface MockStoreV1 {
  version: 1;
  active: ActiveMock | null;
  history: FinishedMock[];
}

function createEmptyMocks(): MockStoreV1 {
  return { version: 1, active: null, history: [] };
}

function loadMocks(): MockStoreV1 {
  const stored = readJson<MockStoreV1 | null>(STORAGE_KEYS.mocks, null);
  return stored && stored.version === 1 ? stored : createEmptyMocks();
}

interface MockStore {
  data: MockStoreV1;
  startMock: () => ActiveMock;
  selectAnswer: (index: number, optionIdx: number) => void;
  toggleFlag: (index: number) => void;
  setCursor: (index: number) => void;
  submitMock: (timedOut?: boolean) => FinishedMock | null;
  abandonMock: () => void;
  resetMocks: () => void;
  importMocks: (incoming: MockStoreV1) => void;
}

export const useMockStore = create<MockStore>((set, get) => ({
  data: loadMocks(),

  startMock: () => {
    const seed = randomSeed();
    const items = buildMockDeck(seed);
    const now = Date.now();
    const active: ActiveMock = {
      id: `mock-${now}`,
      seed,
      startedAt: now,
      endsAt: now + MOCK_DURATION_MS,
      items,
      answers: items.map(() => null),
      flags: items.map(() => false),
      cursor: 0,
    };
    const next: MockStoreV1 = { ...get().data, active };
    writeJson(STORAGE_KEYS.mocks, next);
    set({ data: next });
    return active;
  },

  selectAnswer: (index, optionIdx) => {
    set((state) => {
      if (!state.data.active) return state;
      const answers = state.data.active.answers.slice();
      answers[index] = optionIdx;
      const next: MockStoreV1 = {
        ...state.data,
        active: { ...state.data.active, answers },
      };
      writeJson(STORAGE_KEYS.mocks, next);
      return { data: next };
    });
  },

  toggleFlag: (index) => {
    set((state) => {
      if (!state.data.active) return state;
      const flags = state.data.active.flags.slice();
      flags[index] = !flags[index];
      const next: MockStoreV1 = {
        ...state.data,
        active: { ...state.data.active, flags },
      };
      writeJson(STORAGE_KEYS.mocks, next);
      return { data: next };
    });
  },

  setCursor: (index) => {
    set((state) => {
      if (!state.data.active) return state;
      const clamped = Math.max(0, Math.min(state.data.active.items.length - 1, index));
      const next: MockStoreV1 = {
        ...state.data,
        active: { ...state.data.active, cursor: clamped },
      };
      writeJson(STORAGE_KEYS.mocks, next);
      return { data: next };
    });
  },

  submitMock: (timedOut = false) => {
    const active = get().data.active;
    if (!active) return null;
    const scored = scoreMockAttempt(active.items, active.answers);
    const finished: FinishedMock = {
      id: active.id,
      startedAt: active.startedAt,
      finishedAt: Date.now(),
      timedOut,
      sections: scored.sections,
      passed: scored.passed,
      items: active.items.map((it, i) => ({
        qid: it.qid,
        order: it.order,
        chosen: active.answers[i],
        flagged: active.flags[i],
      })),
    };
    const next: MockStoreV1 = {
      version: 1,
      active: null,
      history: [finished, ...get().data.history].slice(0, 20),
    };
    writeJson(STORAGE_KEYS.mocks, next);
    set({ data: next });
    return finished;
  },

  abandonMock: () => {
    set((state) => {
      const next: MockStoreV1 = { ...state.data, active: null };
      writeJson(STORAGE_KEYS.mocks, next);
      return { data: next };
    });
  },

  resetMocks: () => {
    const fresh = createEmptyMocks();
    writeJson(STORAGE_KEYS.mocks, fresh);
    set({ data: fresh });
  },

  importMocks: (incoming) => {
    const sanitized: MockStoreV1 = {
      version: 1,
      active: null,
      history: Array.isArray(incoming.history) ? incoming.history.slice(0, 20) : [],
    };
    writeJson(STORAGE_KEYS.mocks, sanitized);
    set({ data: sanitized });
  },
}));
