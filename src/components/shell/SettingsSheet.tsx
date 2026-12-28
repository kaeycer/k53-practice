import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { useMockStore, type MockStoreV1 } from '../../state/mockStore';
import { usePrefsStore, type SessionLength, type ThemePref } from '../../state/prefsStore';
import { useProgressStore, type ProgressV2 } from '../../state/progressStore';
import { useSessionStore } from '../../state/sessionStore';
import { Button } from '../ui/primitives';

export function SettingsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { prefs, setTheme, setKeyboardHints, setDefaultSessionLength } = usePrefsStore();
  const progress = useProgressStore((s) => s.data);
  const resetProgress = useProgressStore((s) => s.resetProgress);
  const importProgress = useProgressStore((s) => s.importProgress);
  const mocks = useMockStore((s) => s.data);
  const resetMocks = useMockStore((s) => s.resetMocks);
  const importMocks = useMockStore((s) => s.importMocks);
  const clearSession = useSessionStore((s) => s.clearSession);

  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      progress,
      mocks,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `k53-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Progress exported as JSON.');
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { progress?: ProgressV2; mocks?: MockStoreV1 };
      if (!parsed.progress || parsed.progress.version !== 2) {
        setStatusMsg('Invalid backup file.');
        return;
      }
      importProgress(parsed.progress);
      if (parsed.mocks) importMocks(parsed.mocks);
      clearSession();
      setStatusMsg('Progress imported successfully.');
    } catch {
      setStatusMsg('Could not read that file.');
    }
  };

  const handleConfirmReset = () => {
    resetProgress();
    resetMocks();
    clearSession();
    setConfirmReset(false);
    setStatusMsg('All study progress, mistakes, and mock history cleared.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-2xl border border-line bg-surface p-6 shadow-xl sm:rounded-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-ink">Settings &amp; Data</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Theme */}
          <div>
            <p className="text-xs font-bold tracking-wide text-muted uppercase">Appearance</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(['system', 'light', 'dark'] as ThemePref[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  className={`min-h-10 cursor-pointer rounded-xl border text-sm font-semibold capitalize transition ${
                    prefs.theme === t
                      ? 'border-asphalt bg-asphalt text-white'
                      : 'border-line bg-bg text-ink hover:border-muted/60'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Default session length */}
          <div>
            <p className="text-xs font-bold tracking-wide text-muted uppercase">
              Default Practice Session
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {([10, 20, 'all'] as SessionLength[]).map((len) => (
                <button
                  key={String(len)}
                  type="button"
                  onClick={() => setDefaultSessionLength(len)}
                  className={`min-h-10 cursor-pointer rounded-xl border text-sm font-semibold transition ${
                    prefs.defaultSessionLength === len
                      ? 'border-asphalt bg-asphalt text-white'
                      : 'border-line bg-bg text-ink hover:border-muted/60'
                  }`}
                >
                  {len === 'all' ? 'All' : `${len} Qs`}
                </button>
              ))}
            </div>
          </div>

          {/* Keyboard hints */}
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-bg px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-ink">Show keyboard shortcuts</p>
              <p className="text-xs text-muted">1–4 to answer, Enter for next (desktop)</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.keyboardHints}
              onChange={(e) => setKeyboardHints(e.target.checked)}
              className="h-5 w-5 accent-sign-red"
            />
          </label>

          {/* Export / Import */}
          <div className="border-t border-line pt-4">
            <p className="text-xs font-bold tracking-wide text-muted uppercase">
              Backup &amp; Transfer
            </p>
            <p className="mt-1 text-xs text-muted">
              Your progress is stored 100% locally on this device. Export a JSON backup to move it to another phone or computer.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" onClick={handleExport}>
                <Download className="h-4 w-4" /> Export JSON
              </Button>
              <Button size="sm" onClick={() => fileRef.current?.click()}>
                <Upload className="h-4 w-4" /> Import JSON
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleImport(f);
                  e.target.value = '';
                }}
              />
            </div>
          </div>

          {/* Reset Progress */}
          <div className="border-t border-line pt-4">
            <p className="text-xs font-bold tracking-wide text-muted uppercase">Reset Progress</p>
            {!confirmReset ? (
              <div className="mt-2">
                <Button variant="secondary" size="sm" onClick={() => setConfirmReset(true)}>
                  <RotateCcw className="h-4 w-4 text-bad" /> Reset all study progress
                </Button>
              </div>
            ) : (
              <div className="mt-2 rounded-xl border border-bad/40 bg-bad/8 p-3.5">
                <p className="text-sm font-semibold text-ink">
                  Clear all mastery stats, mistakes, and mock history?
                </p>
                <p className="mt-1 text-xs text-muted">
                  Your theme and settings will be kept. Consider exporting a backup first.
                </p>
                <div className="mt-3 flex gap-2">
                  <Button variant="danger" size="sm" onClick={handleConfirmReset}>
                    Yes, reset everything
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => setConfirmReset(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>

          {statusMsg && (
            <p className="rounded-lg bg-surface-2 px-3 py-2 text-xs font-semibold text-ink">
              {statusMsg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
