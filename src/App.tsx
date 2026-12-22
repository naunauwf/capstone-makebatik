import { Navigate, Route, Routes } from 'react-router-dom';
import { ADMIN_PATHS } from './data/adminData';
import { PUBLIC_PATHS, SECTION_PATHS } from './data/batikCatalog';
import { AdminShell } from './layouts/AdminShell';
import { AppShell } from './layouts/AppShell';
import { AccountSettingsPage } from './pages/AccountSettingsPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminMotifsPage } from './pages/admin/AdminMotifsPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { DashboardPage } from './pages/DashboardPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { Mockup3DPage } from './pages/Mockup3DPage';
import { MyStudioPage } from './pages/MyStudioPage';
import { RegisterPage } from './pages/RegisterPage';
import { SecuritySettingsPage } from './pages/SecuritySettingsPage';
import { SimilarityPage } from './pages/SimilarityPage';

export default function App() {
  return (
    <Routes>
      <Route path={PUBLIC_PATHS.landing} element={<LandingPage />} />
      <Route path={PUBLIC_PATHS.login} element={<LoginPage />} />
      <Route path={PUBLIC_PATHS.register} element={<RegisterPage />} />
      <Route element={<AdminShell />}>
        <Route path={ADMIN_PATHS.dashboard} element={<AdminDashboardPage />} />
        <Route path={ADMIN_PATHS.users} element={<AdminUsersPage />} />
        <Route path={ADMIN_PATHS.motifs} element={<AdminMotifsPage />} />
      </Route>
      <Route element={<AppShell />}>
        <Route path={SECTION_PATHS.dashboard} element={<DashboardPage />} />
        <Route path={SECTION_PATHS.generator} element={<GeneratorPage />} />
        <Route path={SECTION_PATHS.similarity} element={<SimilarityPage />} />
        <Route path={SECTION_PATHS.mockup} element={<Mockup3DPage />} />
        <Route path={SECTION_PATHS.studio} element={<MyStudioPage />} />
        <Route path={SECTION_PATHS.account} element={<AccountSettingsPage />} />
        <Route path={SECTION_PATHS.settings} element={<SecuritySettingsPage />} />
        <Route path={SECTION_PATHS.help} element={<HelpCenterPage />} />
        <Route path="*" element={<Navigate to={PUBLIC_PATHS.landing} replace />} />
      </Route>
    </Routes>
  );
}
