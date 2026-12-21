import { useState, type ReactNode } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import headerOrnament from '../assets/figma/header-ornament.png';
import logoMakeBatik from '../assets/figma/logo-make-batik.png';
import sidebarOrnament from '../assets/figma/sidebar-ornament.png';
import { SECTION_PATHS, type NavSectionId } from '../data/batikCatalog';
import {
  BellIcon,
  BookOpenIcon,
  ChartLineIcon,
  CloseIcon,
  CubeIcon,
  HomeIcon,
  SearchIcon,
  SettingsIcon,
  WandSparkIcon,
} from '../components/Icons';

interface NavItemConfig {
  id: NavSectionId;
  label: string;
  icon: (props: { className?: string }) => ReactNode;
}

const PRIMARY_NAV: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: (p) => <HomeIcon {...p} /> },
  { id: 'generator', label: 'AI Motif Generator', icon: (p) => <WandSparkIcon {...p} /> },
  { id: 'similarity', label: 'Similiarity Checker', icon: (p) => <SearchIcon {...p} /> },
  { id: 'information', label: 'Motif Information', icon: (p) => <BookOpenIcon {...p} /> },
  { id: 'mockup', label: '3D Batik Mockup', icon: (p) => <CubeIcon {...p} /> },
];

const COLLECTION_NAV: NavItemConfig[] = [
  { id: 'studio', label: 'My Studio', icon: (p) => <ChartLineIcon {...p} /> },
];

const ACCOUNT_NAV: NavItemConfig[] = [
  { id: 'settings', label: 'Account & Settings', icon: (p) => <SettingsIcon {...p} /> },
];

const PAGE_HEADERS: Record<
  string,
  { title: string; subtitle: string; ornament: boolean }
> = {
  [SECTION_PATHS.dashboard]: {
    title: 'Halo, Jamal!',
    subtitle: 'Lorem ipsum dolor sit amet',
    ornament: false,
  },
  [SECTION_PATHS.generator]: {
    title: 'AI Modif Generator',
    subtitle: 'Ubah ide atau sketsa menjadi motif batik unik dengan bantuan AI.',
    ornament: true,
  },
  [SECTION_PATHS.similarity]: {
    title: 'Similarity Checker',
    subtitle: 'Periksa kemiripan motif batikmu dengan koleksi motif dalam database kami.',
    ornament: true,
  },
  [SECTION_PATHS.information]: {
    title: 'Motif Information',
    subtitle: 'Jelajahi koleksi motif batik indonesia beserta sejarah, makna, dan aturannya.',
    ornament: true,
  },
  [SECTION_PATHS.mockup]: {
    title: '3D Batik Mockup',
    subtitle: 'Lihat hasil batikmu dalam bentuk 3D pada berbagai produkrealistik.',
    ornament: true,
  },
  [SECTION_PATHS.studio]: {
    title: 'My Studio',
    subtitle: 'Jelajahi desain motif, riwayat, dan favoritmu dalam satu tempat.',
    ornament: true,
  },
  [SECTION_PATHS.settings]: {
    title: 'Account & Settings',
    subtitle: 'Kelola Informasi dan pengaturan akunmu.',
    ornament: true,
  },
};

export function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const headerMeta =
    PAGE_HEADERS[location.pathname] ?? PAGE_HEADERS[SECTION_PATHS.dashboard]!;

  const renderNavGroup = (items: NavItemConfig[]) =>
    items.map((item) => (
      <NavLink
        key={item.id}
        to={SECTION_PATHS[item.id]}
        end={item.id === 'dashboard'}
        className={({ isActive }) =>
          `sidebar-nav-item ${isActive ? 'sidebar-nav-item--active' : ''}`
        }
        onClick={() => setMobileMenuOpen(false)}
      >
        <span className="sidebar-nav-icon">{item.icon({ className: 'nav-svg' })}</span>
        <span className="sidebar-nav-label">{item.label}</span>
      </NavLink>
    ));

  return (
    <div className="app-frame">
      {mobileMenuOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Tutup menu navigasi"
          onClick={() => setMobileMenuOpen(false)}
        />
      ) : null}

      <aside
        className={`sidebar ${mobileMenuOpen ? 'sidebar--open' : ''}`}
        aria-label="Navigasi Utama"
      >
        <div className="sidebar-brand">
          <img
            src={logoMakeBatik}
            alt="Make Batik"
            className="sidebar-logo"
            onClick={() => {
              void navigate(SECTION_PATHS.dashboard);
              setMobileMenuOpen(false);
            }}
          />
          <button
            type="button"
            className="sidebar-close-btn"
            aria-label="Tutup sidebar"
            onClick={() => setMobileMenuOpen(false)}
          >
            <CloseIcon className="icon-16" />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">MENU UTAMA</div>
          <div className="sidebar-group">{renderNavGroup(PRIMARY_NAV)}</div>
          <div className="sidebar-divider" role="separator" />
          <div className="sidebar-section-label">KOLEKSI</div>
          <div className="sidebar-group">{renderNavGroup(COLLECTION_NAV)}</div>
          <div className="sidebar-divider" role="separator" />
          <div className="sidebar-section-label">AKUN</div>
          <div className="sidebar-group">{renderNavGroup(ACCOUNT_NAV)}</div>
        </nav>

        <img
          src={sidebarOrnament}
          alt=""
          aria-hidden="true"
          className="sidebar-ornament"
        />
      </aside>

      <div className="workspace-column">
        {headerMeta.ornament ? (
          <img
            src={headerOrnament}
            alt=""
            aria-hidden="true"
            className="page-header-ornament"
          />
        ) : null}

        <header className="page-header">
          <div className="page-header-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Buka menu navigasi"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="hamburger-lines" aria-hidden="true" />
            </button>
            <div>
              <h1 className="page-title">{headerMeta.title}</h1>
              {headerMeta.subtitle ? (
                <p className="page-subtitle">{headerMeta.subtitle}</p>
              ) : null}
            </div>
          </div>

          <div className="page-header-actions">
            <button type="button" className="icon-circle-btn" aria-label="Notifikasi">
              <BellIcon className="bell-svg" />
              <span className="notification-dot" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="avatar-circle-btn"
              aria-label="Profil Jamal"
              onClick={() => void navigate(SECTION_PATHS.settings)}
            >
              J
            </button>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
