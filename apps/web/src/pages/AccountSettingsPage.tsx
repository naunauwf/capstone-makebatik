import { useState, type FormEvent } from 'react';
import {
  BriefcaseIcon,
  CalendarIcon,
  CameraIcon,
  ChevronDownIcon,
  EditFillIcon,
  HeartIcon,
  HelpCircleIcon,
  LayersIcon,
  MailIcon,
  SaveBoxIcon,
  SettingsIcon,
  UserIcon,
} from '../components/Icons';

type AccountTab = 'profile' | 'settings' | 'help';

export function AccountSettingsPage() {
  const [activeTab, setActiveTab] = useState<AccountTab>('profile');
  const [fullName, setFullName] = useState('Jamal Ludin');
  const [email, setEmail] = useState('jamaludin120297@mymine.com');
  const [profession, setProfession] = useState('Mahasiswa');
  const [joinedDate, setJoinedDate] = useState('10 Desember 2026');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const handleReset = () => {
    setFullName('Jamal Ludin');
    setEmail('jamaludin120297@mymine.com');
    setProfession('Mahasiswa');
    setJoinedDate('10 Desember 2026');
  };

  return (
    <div className="account-page-stack">
      <div className="account-segmented-bar" role="tablist" aria-label="Menu Akun">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'profile'}
          className={`account-segmented-tab ${activeTab === 'profile' ? 'account-segmented-tab--active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <UserIcon className="icon-18" />
          <span>Profil</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'settings'}
          className={`account-segmented-tab ${activeTab === 'settings' ? 'account-segmented-tab--active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <SettingsIcon className="icon-18" />
          <span>Pengaturan</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'help'}
          className={`account-segmented-tab ${activeTab === 'help' ? 'account-segmented-tab--active' : ''}`}
          onClick={() => setActiveTab('help')}
        >
          <HelpCircleIcon className="icon-18" />
          <span>Help Center</span>
        </button>
      </div>

      {activeTab === 'profile' ? (
        <div className="account-profile-grid">
          <section className="account-summary-card" aria-label="Ringkasan Profil">
            <div className="account-avatar-wrap">
              <div className="account-avatar-circle" aria-hidden="true" />
              <button
                type="button"
                className="account-camera-btn"
                aria-label="Ubah foto profil"
              >
                <CameraIcon className="icon-18" />
              </button>
            </div>

            <h2 className="account-display-name">Jamal</h2>

            <button type="button" className="account-photo-pill">
              <EditFillIcon className="icon-16" />
              <span>Ubah Foto Profil</span>
            </button>

            <div className="account-stats-box">
              <div className="account-stat-col">
                <span className="account-stat-label">
                  <LayersIcon className="icon-16" />
                  <span>Total Desain</span>
                </span>
                <strong className="account-stat-value">24</strong>
              </div>

              <span className="account-stat-divider" aria-hidden="true" />

              <div className="account-stat-col">
                <span className="account-stat-label">
                  <HeartIcon className="icon-16" />
                  <span>Favorit</span>
                </span>
                <strong className="account-stat-value">5</strong>
              </div>
            </div>
          </section>

          <section className="account-form-card" aria-label="Detail Akun">
            <form className="account-form" onSubmit={handleSubmit}>
              <div className="account-field">
                <label htmlFor="account-fullname" className="account-label">
                  <UserIcon className="icon-20" />
                  <span>Nama Lengkap</span>
                </label>
                <input
                  id="account-fullname"
                  type="text"
                  className="account-input"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              </div>

              <div className="account-field">
                <label htmlFor="account-email" className="account-label">
                  <MailIcon className="icon-20" />
                  <span>Email</span>
                </label>
                <input
                  id="account-email"
                  type="email"
                  className="account-input"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              <div className="account-field">
                <label htmlFor="account-profession" className="account-label">
                  <BriefcaseIcon className="icon-20" />
                  <span>Profesi</span>
                </label>
                <div className="account-select-wrap">
                  <select
                    id="account-profession"
                    className="account-select"
                    value={profession}
                    onChange={(event) => setProfession(event.target.value)}
                  >
                    <option value="Mahasiswa">Mahasiswa</option>
                    <option value="Desainer">Desainer</option>
                    <option value="Pengrajin Batik">Pengrajin Batik</option>
                  </select>
                  <ChevronDownIcon className="account-select-chevron" />
                </div>
              </div>

              <div className="account-field">
                <label htmlFor="account-joined" className="account-label">
                  <CalendarIcon className="icon-20" />
                  <span>Tanggal Bergabung</span>
                </label>
                <input
                  id="account-joined"
                  type="text"
                  className="account-input"
                  value={joinedDate}
                  onChange={(event) => setJoinedDate(event.target.value)}
                />
              </div>

              <div className="account-form-actions">
                <button
                  type="button"
                  className="account-cancel-btn"
                  onClick={handleReset}
                >
                  Batal
                </button>
                <button type="submit" className="account-save-btn">
                  <SaveBoxIcon className="icon-18" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : activeTab === 'settings' ? (
        <div className="account-settings-placeholder" aria-label="Pengaturan" />
      ) : (
        <div className="figcraft-empty-canvas" aria-label="Help Center" />
      )}
    </div>
  );
}
