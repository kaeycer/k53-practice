import { create } from 'zustand';
import type { FamilyId, SectionId } from '../data/types';
import { readJson, removeKey, STORAGE_KEYS, writeJson } from './storage';

export interface DeckItem {
  qid: string;
  order: [number, number, number, number]; // 0 = answer, 1..3 = distractors
}

export interface PracticeSessionV1 {
  version: 1;
  kind: 'practice' | 'drill';
  filter: 'all' | SectionId | 'mistakes';
  family?: FamilyId;
  items: DeckItem[];
  cursor: number;
  results: Array<0 | 1 | null>;
  chosenIndices: Array<number | null>;
  startedAt: number;
}

interface SessionStore {
  session: PracticeSessionV1 | null;
  startSession: (session: Omit<PracticeSessionV1, 'version' | 'cursor' | 'results' | 'chosenIndices' | 'startedAt'>) => void;
  recordSelection: (index: number, optionIndex: number, isCorrect: boolean) => void;
  advance: () => void;
  clearSession: () => void;
}

function loadSession(): PracticeSessionV1 | null {
  const s = readJson<PracticeSessionV1 | null>(STORAGE_KEYS.session, null);
  return s && s.version === 1 && Array.isArray(s.items) ? s : null;
}

export const useSessionStore = create<SessionStore>((set) => ({
  session: loadSession(),

  startSession: (input) => {
    const next: PracticeSessionV1 = {
      version: 1,
      ...input,
      cursor: 0,
      results: input.items.map(() => null),
      chosenIndices: input.items.map(() => null),
      startedAt: Date.now(),
    };
    writeJson(STORAGE_KEYS.session, next);
    set({ session: next });
  },

  recordSelection: (index, optionIndex, isCorrect) => {
    set((state) => {
      if (!state.session) return state;
      const results = state.session.results.slice();
      const chosenIndices = state.session.chosenIndices.slice();
      results[index] = isCorrect ? 1 : 0;
      chosenIndices[index] = optionIndex;
      const next: PracticeSessionV1 = { ...state.session, results, chosenIndices };
      writeJson(STORAGE_KEYS.session, next);
      return { session: next };
    });
  },

  advance: () => {
    set((state) => {
      if (!state.session) return state;
      const next: PracticeSessionV1 = {
        ...state.session,
        cursor: state.session.cursor + 1,
      };
      writeJson(STORAGE_KEYS.session, next);
      return { session: next };
    });
  },

  clearSession: () => {
    removeKey(STORAGE_KEYS.session);
    set({ session: null });
  },
}));
