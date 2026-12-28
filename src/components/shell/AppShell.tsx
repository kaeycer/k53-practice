import { useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router';
import {
  BookOpen,
  ClipboardCheck,
  Dumbbell,
  LayoutDashboard,
  Monitor,
  Moon,
  Settings,
  Sun,
} from 'lucide-react';
import { usePrefsStore } from '../../state/prefsStore';
import { useProgressStore } from '../../state/progressStore';
import { SettingsSheet } from './SettingsSheet';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Learn', icon: BookOpen, end: false },
  { to: '/practice', label: 'Practice', icon: Dumbbell, end: false },
  { to: '/mock', label: 'Mock Test', icon: ClipboardCheck, end: false },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { prefs, cycleTheme } = usePrefsStore();
  const mistakeCount = useProgressStore((s) => s.data.mistakes.length);

  // Distraction-free exam mode hides main navigation
  const isExamMode = pathname === '/mock/test';
  const isSpeedRun = pathname === '/practice/speed-run';

  if (isExamMode) {
    return <div className="min-h-screen bg-bg text-ink">{children}</div>;
  }

  const ThemeIcon = prefs.theme === 'dark' ? Moon : prefs.theme === 'light' ? Sun : Monitor;

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <header className="sticky top-0 z-30 bg-asphalt text-white shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <NavLink to="/" className="flex items-center gap-2.5 text-white no-underline">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sign-red text-xs font-extrabold tracking-tight text-white ring-2 ring-white/20">
              K53
            </span>
            <div className="leading-tight">
              <div className="text-base font-extrabold tracking-tight sm:text-lg">
                K53 Learner&apos;s Practice
              </div>
              <div className="hidden text-[11px] font-medium text-white/70 sm:block">
                South Africa · Code B (Light Motor Vehicle)
              </div>
            </div>
          </NavLink>

          {/* Desktop Top Navigation */}
          {!isSpeedRun && (
            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-white text-asphalt shadow-xs'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  {to === '/practice' && mistakeCount > 0 && (
                    <span className="rounded-full bg-sign-red px-1.5 py-0.5 text-[10px] leading-none font-extrabold text-white">
                      {mistakeCount}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          )}

          {/* Header Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={cycleTheme}
              title={`Theme: ${prefs.theme} (click to switch)`}
              aria-label={`Switch theme (current: ${prefs.theme})`}
              className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 text-xs font-semibold text-white/90 transition hover:bg-white/15"
            >
              <ThemeIcon className="h-4 w-4" />
              <span className="hidden capitalize sm:inline">{prefs.theme}</span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Open settings and reset options"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/90 transition hover:bg-white/15"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="road-stripe" />
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-24 sm:px-6 md:pb-12">
        {children}

        {!isSpeedRun && (
          <footer className="mt-10 border-t border-line pt-4 text-center">
            <a
              href="https://www.jozilabs.tech/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 py-2 text-xs font-medium text-muted no-underline hover:text-ink"
            >
              <span>Developed by</span>
              {/* Masked so the logo follows the text colour in light and dark themes */}
              <span
                aria-hidden="true"
                className="h-3.5 w-[91px] bg-current [mask:url(/jozilabs-word.png)_center/contain_no-repeat]"
              />
              <span className="sr-only">JoziLabs</span>
            </a>
          </footer>
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      {!isSpeedRun && (
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-md md:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="grid grid-cols-4">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-bold transition ${
                    isActive ? 'text-sign-red' : 'text-muted'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute top-0 h-0.5 w-10 rounded-full bg-sign-red" />
                    )}
                    <div className="relative">
                      <Icon className="h-5 w-5" />
                      {to === '/practice' && mistakeCount > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sign-red px-1 text-[9px] font-extrabold text-white">
                          {mistakeCount}
                        </span>
                      )}
                    </div>
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}

      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
