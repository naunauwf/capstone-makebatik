import { Navigate, Route, Routes } from 'react-router-dom';
import { SECTION_PATHS } from './data/batikCatalog';
import { AppShell } from './layouts/AppShell';
import { AccountSettingsPage } from './pages/AccountSettingsPage';
import { DashboardPage } from './pages/DashboardPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { Mockup3DPage } from './pages/Mockup3DPage';
import { MotifInfoPage } from './pages/MotifInfoPage';
import { MyStudioPage } from './pages/MyStudioPage';
import { SimilarityPage } from './pages/SimilarityPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path={SECTION_PATHS.dashboard} element={<DashboardPage />} />
        <Route path={SECTION_PATHS.generator} element={<GeneratorPage />} />
        <Route path={SECTION_PATHS.similarity} element={<SimilarityPage />} />
        <Route path={SECTION_PATHS.information} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.mockup} element={<Mockup3DPage />} />
        <Route path={SECTION_PATHS.studio} element={<MyStudioPage />} />
        <Route path={SECTION_PATHS.settings} element={<AccountSettingsPage />} />
        <Route path="*" element={<Navigate to={SECTION_PATHS.dashboard} replace />} />
      </Route>
    </Routes>
  );
}
