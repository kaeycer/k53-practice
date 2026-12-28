import { create } from 'zustand';
import type { FamilyId, SectionId, SignId } from '../data/types';
import { todayKey } from '../lib/time';
import { migrateLegacyInto } from './migrations';
import { readJson, requestPersistentStorage, STORAGE_KEYS, writeJson } from './storage';

export interface QuestionProgress {
  seen: number;
  correct: number;
  streak: number;
  recent: string; // bitstring of last 5 results, newest last
  lastAt: number;
}

export type LogMode = 'p' | 'm' | 'd'; // practice | mock | drill
export type LogEntry = [string /* qid */, 0 | 1, number /* ts */, LogMode];

export interface SpeedRunRecord {
  at: number;
  score: number;
  streak: number;
}

export interface ProgressV2 {
  version: 2;
  createdAt: number;
  updatedAt: number;
  questions: Record<string, QuestionProgress>;
  mistakes: string[];
  log: LogEntry[];
  lessonsOpened: Partial<Record<FamilyId, number>>;
  activity: Record<string, number>;
  speedRun: {
    best: number;
    bestStreak: number;
    runs: number;
    recent: SpeedRunRecord[];
    signs: Partial<Record<SignId, { seen: number; correct: number }>>;
  };
  legacy?: {
    sectionTotals: Record<SectionId, [number, number]>;
  };
}

export function createEmptyProgress(): ProgressV2 {
  const now = Date.now();
  return {
    version: 2,
    createdAt: now,
    updatedAt: now,
    questions: {},
    mistakes: [],
    log: [],
    lessonsOpened: {},
    activity: {},
    speedRun: {
      best: 0,
      bestStreak: 0,
      runs: 0,
      recent: [],
      signs: {},
    },
  };
}

function loadInitialProgress(): ProgressV2 {
  const stored = readJson<ProgressV2 | null>(STORAGE_KEYS.progress, null);
  const base = stored && stored.version === 2 ? stored : createEmptyProgress();
  const { progress, migrated } = migrateLegacyInto(base);
  if (migrated) {
    writeJson(STORAGE_KEYS.progress, progress);
  }
  return progress;
}

function pruneActivity(activity: Record<string, number>): Record<string, number> {
  const keys = Object.keys(activity).sort();
  if (keys.length <= 60) return activity;
  const keep = keys.slice(-60);
  return Object.fromEntries(keep.map((k) => [k, activity[k]]));
}

interface ProgressStore {
  data: ProgressV2;
  recordAnswer: (qid: string, isCorrect: boolean, mode: LogMode) => void;
  recordLessonOpened: (family: FamilyId) => void;
  recordSpeedRun: (
    score: number,
    bestStreak: number,
    signResults: Array<{ signId: SignId; correct: boolean }>
  ) => void;
  resetProgress: () => void;
  importProgress: (incoming: ProgressV2) => void;
}

export const useProgressStore = create<ProgressStore>((set) => ({
  data: loadInitialProgress(),

  recordAnswer: (qid, isCorrect, mode) => {
    set((state) => {
      const now = Date.now();
      const prev = state.data.questions[qid] ?? {
        seen: 0,
        correct: 0,
        streak: 0,
        recent: '',
        lastAt: 0,
      };
      const streak = isCorrect ? prev.streak + 1 : 0;
      const recent = (prev.recent + (isCorrect ? '1' : '0')).slice(-5);
      const updatedQ: QuestionProgress = {
        seen: prev.seen + 1,
        correct: prev.correct + (isCorrect ? 1 : 0),
        streak,
        recent,
        lastAt: now,
      };

      let mistakes = state.data.mistakes;
      if (!isCorrect) {
        mistakes = [qid, ...mistakes.filter((id) => id !== qid)];
      } else if (streak >= 2) {
        mistakes = mistakes.filter((id) => id !== qid);
      }

      const entry: LogEntry = [qid, isCorrect ? 1 : 0, now, mode];
      const log: LogEntry[] = [...state.data.log, entry].slice(-400);
      const day = todayKey(new Date(now));
      const activity = pruneActivity({
        ...state.data.activity,
        [day]: (state.data.activity[day] ?? 0) + 1,
      });

      const next: ProgressV2 = {
        ...state.data,
        updatedAt: now,
        questions: { ...state.data.questions, [qid]: updatedQ },
        mistakes,
        log,
        activity,
      };
      writeJson(STORAGE_KEYS.progress, next);
      if (log.length === 1) {
        void requestPersistentStorage();
      }
      return { data: next };
    });
  },

  recordLessonOpened: (family) => {
    set((state) => {
      const next: ProgressV2 = {
        ...state.data,
        updatedAt: Date.now(),
        lessonsOpened: { ...state.data.lessonsOpened, [family]: Date.now() },
      };
      writeJson(STORAGE_KEYS.progress, next);
      return { data: next };
    });
  },

  recordSpeedRun: (score, bestStreak, signResults) => {
    set((state) => {
      const now = Date.now();
      const sr = state.data.speedRun;
      const signs = { ...sr.signs };
      for (const r of signResults) {
        const cur = signs[r.signId] ?? { seen: 0, correct: 0 };
        signs[r.signId] = {
          seen: cur.seen + 1,
          correct: cur.correct + (r.correct ? 1 : 0),
        };
      }
      const next: ProgressV2 = {
        ...state.data,
        updatedAt: now,
        speedRun: {
          best: Math.max(sr.best, score),
          bestStreak: Math.max(sr.bestStreak, bestStreak),
          runs: sr.runs + 1,
          recent: [{ at: now, score, streak: bestStreak }, ...sr.recent].slice(0, 20),
          signs,
        },
      };
      writeJson(STORAGE_KEYS.progress, next);
      return { data: next };
    });
  },

  resetProgress: () => {
    const fresh = createEmptyProgress();
    writeJson(STORAGE_KEYS.progress, fresh);
    set({ data: fresh });
  },

  importProgress: (incoming) => {
    const sanitized: ProgressV2 = {
      ...createEmptyProgress(),
      ...incoming,
      version: 2,
      updatedAt: Date.now(),
    };
    writeJson(STORAGE_KEYS.progress, sanitized);
    set({ data: sanitized });
  },
}));
