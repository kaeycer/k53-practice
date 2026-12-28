import { create } from 'zustand';
import { readJson, STORAGE_KEYS, writeJson } from './storage';

export type ThemePref = 'system' | 'light' | 'dark';
export type MotionPref = 'system' | 'reduced' | 'full';
export type SessionLength = 10 | 20 | 'all';

export interface PrefsV1 {
  version: 1;
  theme: ThemePref;
  motion: MotionPref;
  keyboardHints: boolean;
  defaultSessionLength: SessionLength;
  lastFilter: string;
}

const DEFAULT_PREFS: PrefsV1 = {
  version: 1,
  theme: 'system',
  motion: 'system',
  keyboardHints: true,
  defaultSessionLength: 10,
  lastFilter: 'all',
};

function loadPrefs(): PrefsV1 {
  const stored = readJson<Partial<PrefsV1> | null>(STORAGE_KEYS.prefs, null);
  return { ...DEFAULT_PREFS, ...stored, version: 1 };
}

interface PrefsStore {
  prefs: PrefsV1;
  setTheme: (theme: ThemePref) => void;
  cycleTheme: () => void;
  setMotion: (motion: MotionPref) => void;
  setKeyboardHints: (show: boolean) => void;
  setDefaultSessionLength: (len: SessionLength) => void;
  setLastFilter: (filter: string) => void;
}

export const usePrefsStore = create<PrefsStore>((set) => ({
  prefs: loadPrefs(),

  setTheme: (theme) =>
    set((state) => {
      const prefs = { ...state.prefs, theme };
      writeJson(STORAGE_KEYS.prefs, prefs);
      return { prefs };
    }),

  cycleTheme: () =>
    set((state) => {
      const order: ThemePref[] = ['system', 'light', 'dark'];
      const next = order[(order.indexOf(state.prefs.theme) + 1) % order.length];
      const prefs = { ...state.prefs, theme: next };
      writeJson(STORAGE_KEYS.prefs, prefs);
      return { prefs };
    }),

  setMotion: (motion) =>
    set((state) => {
      const prefs = { ...state.prefs, motion };
      writeJson(STORAGE_KEYS.prefs, prefs);
      return { prefs };
    }),

  setKeyboardHints: (keyboardHints) =>
    set((state) => {
      const prefs = { ...state.prefs, keyboardHints };
      writeJson(STORAGE_KEYS.prefs, prefs);
      return { prefs };
    }),

  setDefaultSessionLength: (defaultSessionLength) =>
    set((state) => {
      const prefs = { ...state.prefs, defaultSessionLength };
      writeJson(STORAGE_KEYS.prefs, prefs);
      return { prefs };
    }),

  setLastFilter: (lastFilter) =>
    set((state) => {
      const prefs = { ...state.prefs, lastFilter };
      writeJson(STORAGE_KEYS.prefs, prefs);
      return { prefs };
    }),
}));
