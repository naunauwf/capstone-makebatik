import { useEffect, useRef, useState, type ReactNode } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import headerOrnament from '../assets/figma/header-ornament.webp';
import logoMakeBatik from '../assets/figma/logo-make-batik-light.webp';
import sidebarOrnament from '../assets/figma/sidebar-ornament.webp';
import {
  PUBLIC_PATHS,
  SECTION_PATHS,
  type NavSectionId,
} from '../data/batikCatalog';
import {
  BellIcon,
  ChartLineIcon,
  CheckCircleOutlineIcon,
  CloseIcon,
  HeadsetIcon,
  HomeIcon,
  LogoutDoorIcon,
  SaveBoxIcon,
  SettingsIcon,
  UserIcon,
} from '../components/Icons';

interface NavItemConfig {
  id: NavSectionId;
  label: string;
  icon: (props: { className?: string }) => ReactNode;
}

const PRIMARY_NAV: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: (p) => <HomeIcon {...p} /> },
];

const COLLECTION_NAV: NavItemConfig[] = [
  { id: 'studio', label: 'My Studio', icon: (p) => <ChartLineIcon {...p} /> },
];

const ACCOUNT_NAV: NavItemConfig[] = [
  { id: 'settings', label: 'Settings', icon: (p) => <SettingsIcon {...p} /> },
  { id: 'help', label: 'Help Center', icon: (p) => <HeadsetIcon {...p} /> },
];

const USER_NOTIFICATIONS = [
  {
    id: 'u-notif-1',
    title: 'Motif berhasil dibuat',
    description: 'Desain siap untuk digunakan.',
    type: 'check' as const,
  },
  {
    id: 'u-notif-2',
    title: 'Desain berhasil disimpan',
    description: 'Desain tersimpan di My Studio.',
    type: 'save' as const,
  },
];

const PAGE_HEADERS: Record<
  string,
  { title: string; subtitle: string; ornament: boolean }
> = {
  [SECTION_PATHS.dashboard]: {
    title: 'Halo, Jamal!',
    subtitle: 'Lanjutkan eksplorasi dan kembangkan kreativitas batikmu dengan teknologi AI',
    ornament: false,
  },
  [SECTION_PATHS.generator]: {
    title: 'AI Motif Generator',
    subtitle: 'Ubah ide atau sketsa menjadi motif batik unik dengan bantuan AI.',
    ornament: true,
  },
  [SECTION_PATHS.similarity]: {
    title: 'Similarity Checker',
    subtitle: 'Periksa kemiripan motif batikmu dengan koleksi motif dalam database kami.',
    ornament: true,
  },
  [SECTION_PATHS.mockup]: {
    title: '3D Batik Mockup',
    subtitle: 'Lihat hasil batikmu dalam bentuk 3D pada berbagai produk realistik.',
    ornament: true,
  },
  [SECTION_PATHS.studio]: {
    title: 'My Studio',
    subtitle: 'Jelajahi desain motif, riwayat, dan favoritmu dalam satu tempat.',
    ornament: true,
  },
  [SECTION_PATHS.account]: {
    title: 'Account',
    subtitle: 'Personalisasi profil untuk pengalaman berkarya yang lebih baik.',
    ornament: true,
  },
  [SECTION_PATHS.settings]: {
    title: 'Pengaturan',
    subtitle: 'Kelola pengaturan akun Make Batik sesuai kebutuhanmu.',
    ornament: true,
  },
  [SECTION_PATHS.help]: {
    title: 'Help Center',
    subtitle: 'Temukan panduan penggunaan fitur Make Batik.',
    ornament: true,
  },
};

export function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const headerMeta =
    PAGE_HEADERS[location.pathname] ?? PAGE_HEADERS[SECTION_PATHS.dashboard]!;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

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
            <div className="admin-popover-anchor" ref={notifRef}>
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Notifikasi"
                aria-expanded={notifOpen}
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
              >
                <BellIcon className="bell-svg" />
                <span className="notification-dot" aria-hidden="true" />
              </button>

              {notifOpen ? (
                <div className="admin-notif-popover" role="dialog" aria-label="Notifikasi">
                  <div className="admin-notif-header">
                    <h2 className="admin-notif-title">Notifikasi</h2>
                    <button
                      type="button"
                      className="admin-notif-close"
                      aria-label="Tutup notifikasi"
                      onClick={() => setNotifOpen(false)}
                    >
                      <CloseIcon className="icon-14" />
                    </button>
                  </div>
                  <div className="admin-notif-list">
                    {USER_NOTIFICATIONS.map((item) => (
                      <div key={item.id} className="admin-notif-item">
                        <span className="admin-notif-icon">
                          {item.type === 'check' ? (
                            <CheckCircleOutlineIcon className="icon-20" />
                          ) : (
                            <SaveBoxIcon className="icon-20" />
                          )}
                        </span>
                        <div>
                          <div className="admin-notif-item-title">{item.title}</div>
                          <div className="admin-notif-item-desc">{item.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="admin-popover-anchor" ref={profileRef}>
              <button
                type="button"
                className="avatar-circle-btn"
                aria-label="Menu profil Jamal"
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
              >
                J
              </button>

              {profileOpen ? (
                <div className="admin-profile-menu" role="menu">
                  <div className="admin-profile-menu-head">
                    <span className="admin-profile-avatar admin-profile-avatar--dark">
                      J
                    </span>
                    <div>
                      <div className="admin-profile-menu-name">Jamal</div>
                      <div className="admin-profile-menu-email">Jamal@gmail.com</div>
                    </div>
                  </div>
                  <div className="admin-profile-menu-divider" />
                  <button
                    type="button"
                    role="menuitem"
                    className="admin-profile-logout-item"
                    onClick={() => {
                      setProfileOpen(false);
                      void navigate(SECTION_PATHS.account);
                    }}
                  >
                    <UserIcon className="icon-18" />
                    <span>Profil Saya</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className="admin-profile-logout-item"
                    onClick={() => {
                      setProfileOpen(false);
                      setLogoutModalOpen(true);
                    }}
                  >
                    <LogoutDoorIcon className="icon-18" />
                    <span>Keluar dari akun</span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>

      {logoutModalOpen ? (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="user-logout-title"
          onClick={() => setLogoutModalOpen(false)}
        >
          <div
            className="admin-confirm-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-confirm-icon-circle">
              <LogoutDoorIcon className="icon-26" />
            </div>
            <h2 id="user-logout-title" className="admin-confirm-title">
              Keluar dari akun?
            </h2>
            <p className="admin-confirm-desc">
              Apakah Anda yakin ingin keluar dari akun Make Batik?
            </p>
            <div className="admin-confirm-actions">
              <button
                type="button"
                className="admin-btn admin-btn--outline"
                onClick={() => setLogoutModalOpen(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                onClick={() => {
                  setLogoutModalOpen(false);
                  void navigate(PUBLIC_PATHS.landing);
                }}
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
