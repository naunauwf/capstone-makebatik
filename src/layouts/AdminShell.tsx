import { useEffect, useRef, useState, type ReactNode } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import headerOrnament from '../assets/figma/header-ornament.webp';
import logoMakeBatik from '../assets/figma/logo-make-batik-light.webp';
import sidebarOrnament from '../assets/figma/sidebar-ornament.webp';
import {
  ADMIN_NOTIFICATIONS,
  ADMIN_PATHS,
  type AdminSectionId,
} from '../data/adminData';
import { PUBLIC_PATHS } from '../data/batikCatalog';
import {
  BellOutlineIcon,
  ChartLineIcon,
  CheckCircleOutlineIcon,
  ChevronDownIcon,
  CloseIcon,
  HomeIcon,
  LogoutDoorIcon,
  SaveBoxIcon,
  UserIcon,
  UsersGroupIcon,
} from '../components/Icons';

interface AdminNavItemConfig {
  id: AdminSectionId;
  label: string;
  icon: (props: { className?: string }) => ReactNode;
}

const ADMIN_NAV_ITEMS: AdminNavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: (p) => <HomeIcon {...p} /> },
  { id: 'users', label: 'User Management', icon: (p) => <UsersGroupIcon {...p} /> },
  { id: 'motifs', label: 'Motif Management', icon: (p) => <ChartLineIcon {...p} /> },
];

const ADMIN_PAGE_HEADERS: Record<
  string,
  { title: string; subtitle: string; ornament: boolean }
> = {
  [ADMIN_PATHS.dashboard]: {
    title: 'Dashboard Admin',
    subtitle: 'Kelola data pengguna, motif batik, dan aktivitas platform Make Batik.',
    ornament: false,
  },
  [ADMIN_PATHS.users]: {
    title: 'User Management',
    subtitle: 'Kelola seluruh akun pengguna Make Batik di sini.',
    ornament: true,
  },
  [ADMIN_PATHS.motifs]: {
    title: 'Motif Management',
    subtitle: 'Kelola database motif batik untuk pengecekan kemiripan.',
    ornament: true,
  },
};

export function AdminShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileLoginOpen, setProfileLoginOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const headerMeta =
    ADMIN_PAGE_HEADERS[location.pathname] ?? ADMIN_PAGE_HEADERS[ADMIN_PATHS.dashboard]!;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileLoginOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className="app-frame admin-app-frame">
      {mobileMenuOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Tutup menu navigasi admin"
          onClick={() => setMobileMenuOpen(false)}
        />
      ) : null}

      <aside
        className={`sidebar admin-sidebar ${mobileMenuOpen ? 'sidebar--open' : ''}`}
        aria-label="Navigasi Admin Panel"
      >
        <div className="admin-sidebar-brand">
          <img
            src={logoMakeBatik}
            alt="Make Batik"
            className="sidebar-logo"
            onClick={() => {
              void navigate(ADMIN_PATHS.dashboard);
              setMobileMenuOpen(false);
            }}
          />
          <span className="admin-panel-badge">ADMIN PANEL</span>
          <button
            type="button"
            className="sidebar-close-btn"
            aria-label="Tutup sidebar"
            onClick={() => setMobileMenuOpen(false)}
          >
            <CloseIcon className="icon-16" />
          </button>
        </div>

        <nav className="sidebar-nav admin-sidebar-nav">
          <div className="sidebar-group">
            {ADMIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                to={ADMIN_PATHS[item.id]}
                end={item.id === 'dashboard'}
                className={({ isActive }) =>
                  `sidebar-nav-item ${isActive ? 'sidebar-nav-item--active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sidebar-nav-icon">
                  {item.icon({ className: 'nav-svg' })}
                </span>
                <span className="sidebar-nav-label">{item.label}</span>
              </NavLink>
            ))}
          </div>
          <div className="sidebar-divider" role="separator" />
        </nav>

        <img
          src={sidebarOrnament}
          alt=""
          aria-hidden="true"
          className="sidebar-ornament"
        />
      </aside>

      <div className="workspace-column admin-workspace-column">
        {headerMeta.ornament ? (
          <img
            src={headerOrnament}
            alt=""
            aria-hidden="true"
            className="page-header-ornament"
          />
        ) : null}

        <header className="page-header admin-page-header">
          <div className="page-header-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Buka menu navigasi admin"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="hamburger-lines" aria-hidden="true" />
            </button>
            <div>
              <h1 className="admin-page-title">{headerMeta.title}</h1>
              <p className="admin-page-subtitle">{headerMeta.subtitle}</p>
            </div>
          </div>

          <div className="admin-header-actions">
            <div className="admin-popover-anchor" ref={notifRef}>
              <button
                type="button"
                className="admin-bell-btn"
                aria-label="Notifikasi"
                aria-expanded={notifOpen}
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileLoginOpen(false);
                }}
              >
                <BellOutlineIcon className="icon-26" />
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
                    {ADMIN_NOTIFICATIONS.map((item) => (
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

            <span className="admin-header-divider" aria-hidden="true" />

            <div className="admin-popover-anchor" ref={profileRef}>
              <button
                type="button"
                className="admin-profile-pill"
                aria-expanded={profileLoginOpen}
                onClick={() => {
                  setProfileLoginOpen((prev) => !prev);
                  setNotifOpen(false);
                }}  
              >
                <span className="admin-profile-avatar">
                  <UserIcon className="icon-18" />
                </span>
                <span className="admin-profile-name">Admin</span>
                <ChevronDownIcon className="icon-16" />
              </button>

              {profileLoginOpen ? (
                <div className="admin-profile-menu" role="menu">
                  <div className="admin-profile-menu-head">
                    <span className="admin-profile-avatar admin-profile-avatar--dark">
                      <UserIcon className="icon-16" />
                    </span>
                    <div>
                      <div className="admin-profile-menu-name">Administrator</div>
                      <div className="admin-profile-menu-email">admin@makebatik.com</div>
                    </div>
                  </div>
                  <div className="admin-profile-menu-divider" />
                  <button
                    type="button"
                    role="menuitem"
                    className="admin-profile-logout-item"
                    onClick={() => {
                      setProfileLoginOpen(true);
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

        <main className="page-content admin-page-content">
          <Outlet />
        </main>
      </div>

      {logoutModalOpen ? (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-logout-title"
          onClick={() => setLogoutModalOpen(false)}
        >
          <div
            className="admin-confirm-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-confirm-icon-circle">
              <LogoutDoorIcon className="icon-26" />
            </div>
            <h2 id="admin-logout-title" className="admin-confirm-title">
              Keluar dari akun?
            </h2>
            <p className="admin-confirm-desc">
              Apakah Anda yakin ingin keluar dari akun admin Make Batik?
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
                  void navigate(PUBLIC_PATHS.login);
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
