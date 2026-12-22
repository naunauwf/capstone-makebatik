import { useEffect, useMemo, useRef, useState } from 'react';
import adminUsersWaves from '../../assets/figma/admin-users-waves.webp';
import {
  INITIAL_ADMIN_USERS,
  type AdminUserItem,
  type AdminUserStatus,
} from '../../data/adminData';
import {
  BanIcon,
  CheckCircleOutlineIcon,
  CheckIcon,
  ChevronDownIcon,
  EllipsisHorizontalIcon,
  EyeOutlineIcon,
  SearchIcon,
} from '../../components/Icons';

type StatusFilter = 'all' | AdminUserStatus;

const STATUS_FILTER_LABELS: Record<StatusFilter, string> = {
  all: 'Semua Status',
  active: 'Aktif',
  inactive: 'Nonaktif',
};

export function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserItem[]>(INITIAL_ADMIN_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [detailUser, setDetailUser] = useState<AdminUserItem | null>(null);
  const [toggleTarget, setToggleTarget] = useState<AdminUserItem | null>(null);

  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (filterRef.current && !filterRef.current.contains(target)) {
        setFilterOpen(false);
      }
      if (!(target instanceof Element) || !target.closest('.admin-row-action-anchor')) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return users.filter((user) => {
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      const matchesQuery =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [users, searchQuery, statusFilter]);

  function handleConfirmToggleStatus() {
    if (!toggleTarget) return;
    setUsers((prev) =>
      prev.map((user) =>
        user.id === toggleTarget.id
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user,
      ),
    );
    setToggleTarget(null);
  }

  return (
    <div className="admin-users-page">
      <section className="admin-card admin-panel-card" aria-labelledby="admin-users-heading">
        <div className="admin-panel-head">
          <h2 id="admin-users-heading" className="admin-panel-title">
            Daftar Pengguna
          </h2>
          <p className="admin-panel-subtitle">Total {users.length} Pengguna</p>
        </div>

        <div className="admin-toolbar">
          <label className="admin-search-box">
            <SearchIcon className="icon-18 admin-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama pengguna atau email..."
              className="admin-search-input"
            />
          </label>

          <div className="admin-popover-anchor" ref={filterRef}>
            <button
              type="button"
              className="admin-filter-btn"
              aria-expanded={filterOpen}
              onClick={() => setFilterOpen((prev) => !prev)}
            >
              <span>
                {statusFilter === 'all' ? 'Filter Status' : STATUS_FILTER_LABELS[statusFilter]}
              </span>
              <ChevronDownIcon className="icon-16" />
            </button>

            {filterOpen ? (
              <div className="admin-dropdown-menu" role="listbox" aria-label="Filter status pengguna">
                <div className="admin-dropdown-heading">Filter Status</div>
                {(['all', 'active', 'inactive'] as StatusFilter[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="option"
                    aria-selected={statusFilter === option}
                    className={`admin-dropdown-item ${statusFilter === option ? 'admin-dropdown-item--active' : ''}`}
                    onClick={() => {
                      setStatusFilter(option);
                      setFilterOpen(false);
                    }}
                  >
                    <span>{STATUS_FILTER_LABELS[option]}</span>
                    {statusFilter === option ? <CheckIcon className="icon-14" /> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="admin-table-wrap admin-table-wrap--overflow-visible">
          <table className="admin-table admin-table--users">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Email</th>
                <th>Status</th>
                <th>Tanggal Bergabung</th>
                <th className="admin-col-action">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="admin-table-empty">
                    Tidak ada pengguna yang sesuai dengan pencarian.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="admin-cell-name">{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span
                        className={`admin-status-pill ${
                          user.status === 'active'
                            ? 'admin-status-pill--active'
                            : 'admin-status-pill--inactive'
                        }`}
                      >
                        <span className="admin-status-dot" aria-hidden="true" />
                        {user.status === 'active' ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td>{user.joinedDate}</td>
                    <td className="admin-col-action">
                      <div className="admin-row-action-anchor">
                        <button
                          type="button"
                          className="admin-ellipsis-btn"
                          aria-label={`Aksi untuk ${user.name}`}
                          aria-expanded={openMenuId === user.id}
                          onClick={() =>
                            setOpenMenuId((prev) => (prev === user.id ? null : user.id))
                          }
                        >
                          <EllipsisHorizontalIcon className="icon-18" />
                        </button>

                        {openMenuId === user.id ? (
                          <div className="admin-row-menu" role="menu">
                            <button
                              type="button"
                              role="menuitem"
                              className="admin-row-menu-item"
                              onClick={() => {
                                setDetailUser(user);
                                setOpenMenuId(null);
                              }}
                            >
                              <EyeOutlineIcon className="icon-16" />
                              <span>Lihat Detail</span>
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              className={`admin-row-menu-item ${
                                user.status === 'active'
                                  ? 'admin-row-menu-item--danger'
                                  : 'admin-row-menu-item--success'
                              }`}
                              onClick={() => {
                                setToggleTarget(user);
                                setOpenMenuId(null);
                              }}
                            >
                              {user.status === 'active' ? (
                                <>
                                  <BanIcon className="icon-16" />
                                  <span>Nonaktifkan Akun</span>
                                </>
                              ) : (
                                <>
                                  <CheckCircleOutlineIcon className="icon-16" />
                                  <span>Aktifkan Akun</span>
                                </>
                              )}
                            </button>
                          </div>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <img
        src={adminUsersWaves}
        alt=""
        aria-hidden="true"
        className="admin-users-waves"
      />

      {detailUser ? (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-user-detail-title"
          onClick={() => setDetailUser(null)}
        >
          <div className="admin-detail-modal" onClick={(e) => e.stopPropagation()}>
            <h2 id="admin-user-detail-title" className="admin-detail-title">
              Detail Pengguna
            </h2>
            <dl className="admin-detail-list">
              <div className="admin-detail-row">
                <dt>Nama</dt>
                <dd>: {detailUser.name}</dd>
              </div>
              <div className="admin-detail-row">
                <dt>Email</dt>
                <dd>: {detailUser.email}</dd>
              </div>
              <div className="admin-detail-row">
                <dt>Status</dt>
                <dd className="admin-detail-status">
                  :{' '}
                  <span
                    className={`admin-status-pill ${
                      detailUser.status === 'active'
                        ? 'admin-status-pill--active'
                        : 'admin-status-pill--inactive'
                    }`}
                  >
                    <span className="admin-status-dot" aria-hidden="true" />
                    {detailUser.status === 'active' ? 'Aktif' : 'Nonaktif'}
                  </span>
                </dd>
              </div>
              <div className="admin-detail-row">
                <dt>Tanggal Bergabung</dt>
                <dd>: {detailUser.joinedDate}</dd>
              </div>
            </dl>
            <div className="admin-detail-footer">
              <button
                type="button"
                className="admin-btn admin-btn--primary admin-btn--sm"
                onClick={() => setDetailUser(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toggleTarget ? (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-toggle-user-title"
          onClick={() => setToggleTarget(null)}
        >
          <div className="admin-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <h2 id="admin-toggle-user-title" className="admin-confirm-title">
              {toggleTarget.status === 'active'
                ? 'Nonaktifkan akun?'
                : 'Aktifkan Akun?'}
            </h2>
            <p className="admin-confirm-desc">
              {toggleTarget.status === 'active'
                ? `Apakah Anda yakin ingin menonaktifkan akun ${toggleTarget.name}?`
                : `Akun ${toggleTarget.name} dapat masuk kembali setelah diaktifkan`}
            </p>
            <div className="admin-confirm-actions">
              <button
                type="button"
                className="admin-btn admin-btn--outline"
                onClick={() => setToggleTarget(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                onClick={handleConfirmToggleStatus}
              >
                {toggleTarget.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
