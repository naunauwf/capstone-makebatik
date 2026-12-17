import { Navigate, Route, Routes } from 'react-router-dom';
import { SECTION_PATHS } from './data/batikCatalog';
import { AppShell } from './layouts/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { MotifInfoPage } from './pages/MotifInfoPage';
import { SimilarityPage } from './pages/SimilarityPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path={SECTION_PATHS.dashboard} element={<DashboardPage />} />
        <Route path={SECTION_PATHS.generator} element={<GeneratorPage />} />
        <Route path={SECTION_PATHS.similarity} element={<SimilarityPage />} />
        <Route path={SECTION_PATHS.information} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.mockup} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.designs} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.history} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.favorites} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.help} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.feedback} element={<MotifInfoPage />} />
        <Route path={SECTION_PATHS.settings} element={<MotifInfoPage />} />
        <Route path="*" element={<Navigate to={SECTION_PATHS.dashboard} replace />} />
      </Route>
    </Routes>
  );
}
