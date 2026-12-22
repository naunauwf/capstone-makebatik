import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import adminHeroWaves from '../../assets/figma/admin-hero-waves.webp';
import {
  ADMIN_KPI_STATS,
  ADMIN_PATHS,
  FEATURE_USAGE_BY_RANGE,
  FEATURE_USAGE_LABELS,
  INITIAL_ADMIN_USERS,
  type FeatureUsageRange,
} from '../../data/adminData';
import {
  CheckIcon,
  ChevronDownIcon,
  FlowerOutlineIcon,
  InfinityIcon,
  SparkleFourIcon,
  UsersOutlineIcon,
} from '../../components/Icons';

const RANGE_OPTIONS: FeatureUsageRange[] = ['7d', '30d', 'all'];

function BarFloralOrnament() {
  return (
    <svg
      className="admin-bar-ornament"
      viewBox="0 0 180 42"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 38C34 26 60 22 90 22C120 22 146 26 172 38"
        stroke="#D7AB6C"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M28 36C48 28 68 26 90 26C112 26 132 28 152 36"
        stroke="#D7AB6C"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <circle cx="90" cy="21" r="4.5" stroke="#D7AB6C" strokeWidth="1.1" strokeOpacity="0.85" />
      <ellipse cx="90" cy="12" rx="3" ry="5" stroke="#D7AB6C" strokeWidth="1" strokeOpacity="0.7" />
      <ellipse cx="90" cy="30" rx="3" ry="5" stroke="#D7AB6C" strokeWidth="1" strokeOpacity="0.7" />
      <ellipse cx="81" cy="21" rx="5" ry="3" stroke="#D7AB6C" strokeWidth="1" strokeOpacity="0.7" />
      <ellipse cx="99" cy="21" rx="5" ry="3" stroke="#D7AB6C" strokeWidth="1" strokeOpacity="0.7" />
      <ellipse cx="83.5" cy="14.5" rx="3" ry="4.5" transform="rotate(-45 83.5 14.5)" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.55" />
      <ellipse cx="96.5" cy="14.5" rx="3" ry="4.5" transform="rotate(45 96.5 14.5)" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.55" />
      <ellipse cx="83.5" cy="27.5" rx="3" ry="4.5" transform="rotate(45 83.5 27.5)" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.55" />
      <ellipse cx="96.5" cy="27.5" rx="3" ry="4.5" transform="rotate(-45 96.5 27.5)" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.55" />
      <circle cx="117" cy="24" r="2.2" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.55" />
      <path d="M112 29l5-5 5 5" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.5" />
      <circle cx="63" cy="24" r="2.2" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.55" />
      <path d="M58 29l5-5 5 5" stroke="#D7AB6C" strokeWidth="0.9" strokeOpacity="0.5" />
    </svg>
  );
}

export function AdminDashboardPage() {
  const [range, setRange] = useState<FeatureUsageRange>('7d');
  const [rangeOpen, setRangeOpen] = useState(false);
  const rangeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (rangeRef.current && !rangeRef.current.contains(event.target as Node)) {
        setRangeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const bars = FEATURE_USAGE_BY_RANGE[range];

  const { maxTick, ticks } = useMemo(() => {
    if (range === '7d') {
      return { maxTick: 300, ticks: [300, 250, 200, 150, 100, 50, 0] };
    }
    if (range === '30d') {
      return { maxTick: 1000, ticks: [1000, 800, 600, 400, 200, 0] };
    }
    return { maxTick: 3000, ticks: [3000, 2500, 2000, 1500, 1000, 500, 0] };
  }, [range]);

  const kpiCards = [
    {
      id: 'users',
      label: 'Total Pengguna',
      value: ADMIN_KPI_STATS.totalUsers,
      icon: <UsersOutlineIcon className="icon-26" />,
    },
    {
      id: 'motifs',
      label: 'Total Motif Batik',
      value: ADMIN_KPI_STATS.totalMotifs,
      icon: <FlowerOutlineIcon className="icon-26" />,
    },
    {
      id: 'generations',
      label: 'Generasi AI',
      value: ADMIN_KPI_STATS.aiGenerations,
      icon: <SparkleFourIcon className="icon-26" />,
    },
    {
      id: 'similarity',
      label: 'Pengecekan Kemiripan',
      value: ADMIN_KPI_STATS.similarityChecks,
      icon: <InfinityIcon className="icon-26" />,
    },
  ];

  return (
    <div className="admin-dashboard">
      <section className="admin-hero-banner" aria-label="Selamat datang admin">
        <div className="admin-hero-content">
          <h2 className="admin-hero-title">Selamat Datang, Admin</h2>
          <p className="admin-hero-subtitle">
            Pantau dan kelola seluruh data Make Batik melalui dashboard ini.
          </p>
        </div>
        <img
          src={adminHeroWaves}
          alt=""
          aria-hidden="true"
          className="admin-hero-waves"
        />
      </section>

      <section className="admin-kpi-grid" aria-label="Ringkasan statistik">
        {kpiCards.map((card) => (
          <article key={card.id} className="admin-kpi-card">
            <div className="admin-kpi-icon">{card.icon}</div>
            <div className="admin-kpi-text">
              <span className="admin-kpi-label">{card.label}</span>
              <strong className="admin-kpi-value">{card.value}</strong>
            </div>
          </article>
        ))}
      </section>

      <section className="admin-card admin-chart-card" aria-labelledby="admin-chart-title">
        <div className="admin-card-header">
          <h2 id="admin-chart-title" className="admin-section-title">
            Statistik Penggunaan Fitur
          </h2>

          <div className="admin-popover-anchor" ref={rangeRef}>
            <button
              type="button"
              className="admin-range-btn"
              aria-expanded={rangeOpen}
              onClick={() => setRangeOpen((prev) => !prev)}
            >
              <span>{FEATURE_USAGE_LABELS[range]}</span>
              <ChevronDownIcon className="icon-16" />
            </button>

            {rangeOpen ? (
              <div className="admin-dropdown-menu" role="listbox" aria-label="Pilih rentang waktu">
                {RANGE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={range === option}
                    className={`admin-dropdown-item ${range === option ? 'admin-dropdown-item--active' : ''}`}
                    onClick={() => {
                      setRange(option);
                      setRangeOpen(false);
                    }}
                  >
                    <span>{FEATURE_USAGE_LABELS[option]}</span>
                    {range === option ? <CheckIcon className="icon-14" /> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="admin-chart-shell">
          <div className="admin-chart-y-label">Jumlah Penggunaan</div>
          <div className="admin-chart-plot">
            <div className="admin-chart-grid">
              {ticks.map((tick) => (
                <div key={tick} className="admin-chart-grid-row">
                  <span className="admin-chart-tick">{tick}</span>
                  <span className="admin-chart-line" />
                </div>
              ))}
            </div>

            <div className="admin-chart-bars">
              {bars.map((bar) => {
                const heightPercent = Math.min(100, Math.round((bar.value / maxTick) * 100));
                return (
                  <div key={bar.id} className="admin-chart-bar-col">
                    <div className="admin-chart-bar-track">
                      <div
                        className="admin-chart-bar"
                        style={{ height: `${heightPercent}%` }}
                      >
                        <span className="admin-chart-bar-value">{bar.value}</span>
                        <BarFloralOrnament />
                      </div>
                    </div>
                    <span className="admin-chart-bar-label">{bar.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="admin-card admin-recent-card" aria-labelledby="admin-recent-title">
        <div className="admin-card-header admin-recent-header">
          <h2 id="admin-recent-title" className="admin-recent-title">
            Pengguna Terbaru
          </h2>
          <Link to={ADMIN_PATHS.users} className="admin-link-btn">
            Lihat Semua
          </Link>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table admin-table--compact">
            <thead>
              <tr>
                <th>No.</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Tanggal Bergabung</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_ADMIN_USERS.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}.</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.joinedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
