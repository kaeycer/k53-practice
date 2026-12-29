import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { AppShell } from './components/shell/AppShell';
import { DashboardView } from './features/dashboard/DashboardView';
import { LearnView } from './features/learn/LearnView';
import { MockResultsView } from './features/mock/MockResultsView';
import { MockSessionView } from './features/mock/MockSessionView';
import { MockView } from './features/mock/MockView';
import { PracticeView } from './features/practice/PracticeView';
import { SpeedRunView } from './features/practice/SpeedRunView';
import { useSeo } from './hooks/useSeo';
import { useThemeSync } from './hooks/useTheme';

function AppRoutes() {
  useThemeSync();
  useSeo();

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardView />} />
        <Route path="/learn" element={<LearnView />} />
        <Route path="/learn/:lessonId" element={<LearnView />} />
        <Route path="/practice" element={<PracticeView />} />
        <Route path="/practice/speed-run" element={<SpeedRunView />} />
        <Route path="/mock" element={<MockView />} />
        <Route path="/mock/test" element={<MockSessionView />} />
        <Route path="/mock/results/:attemptId" element={<MockResultsView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
