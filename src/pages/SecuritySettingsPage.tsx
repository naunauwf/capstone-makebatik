import { useState, type FormEvent } from 'react';
import settingsLockBatik from '../assets/figma/settings-lock-batik.webp';
import {
  CheckCircleOutlineIcon,
  EyeOffOutlineIcon,
  EyeOutlineIcon,
  LockIcon,
  ShieldExclamationIcon,
} from '../components/Icons';

export function SecuritySettingsPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSuccessMessage('');

    if (!currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      setErrorMessage('Mohon lengkapi seluruh kolom kata sandi.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorMessage('Kata sandi baru minimal 8 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

    setErrorMessage('');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setSuccessMessage('Kata sandi berhasil diperbarui.');
  }

  return (
    <section className="security-card" aria-labelledby="security-heading">
      <div className="security-aside">
        <img
          src={settingsLockBatik}
          alt="Ilustrasi gembok keamanan batik"
          className="security-lock-img"
        />
        <h2 className="security-aside-title">Keamanan Akun</h2>
        <p className="security-aside-desc">
          Perbarui kata sandi untuk menjaga keamanan akunmu.
        </p>
      </div>

      <form className="security-form" onSubmit={handleSubmit} noValidate>
        <h2 id="security-heading" className="security-form-title">
          Ubah Kata Sandi
        </h2>

        <div className="security-field">
          <label htmlFor="sec-current" className="security-label">
            Kata sandi saat ini
          </label>
          <div className="security-input-wrap">
            <LockIcon className="security-input-icon" />
            <input
              id="sec-current"
              type={showCurrent ? 'text' : 'password'}
              placeholder="Masukkan kata sandi saat ini"
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className="security-input"
            />
            <button
              type="button"
              className="security-eye-btn"
              aria-label={showCurrent ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              onClick={() => setShowCurrent((prev) => !prev)}
            >
              {showCurrent ? (
                <EyeOutlineIcon className="icon-18" />
              ) : (
                <EyeOffOutlineIcon className="icon-18" />
              )}
            </button>
          </div>
        </div>

        <div className="security-field">
          <label htmlFor="sec-new" className="security-label">
            Kata sandi baru
          </label>
          <div className="security-input-wrap">
            <LockIcon className="security-input-icon" />
            <input
              id="sec-new"
              type={showNew ? 'text' : 'password'}
              placeholder="Masukkan kata sandi baru"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className="security-input"
            />
            <button
              type="button"
              className="security-eye-btn"
              aria-label={showNew ? 'Sembunyikan kata sandi baru' : 'Lihat kata sandi baru'}
              onClick={() => setShowNew((prev) => !prev)}
            >
              {showNew ? (
                <EyeOutlineIcon className="icon-18" />
              ) : (
                <EyeOffOutlineIcon className="icon-18" />
              )}
            </button>
          </div>
          <span className="security-hint">Minimal 8 karakter</span>
        </div>

        <div className="security-field">
          <label htmlFor="sec-confirm" className="security-label">
            Konfirmasi kata sandi baru
          </label>
          <div className="security-input-wrap">
            <LockIcon className="security-input-icon" />
            <input
              id="sec-confirm"
              type={showConfirm ? 'text' : 'password'}
              placeholder="Ulangi kata sandi baru"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setErrorMessage('');
                setSuccessMessage('');
              }}
              className="security-input"
            />
            <button
              type="button"
              className="security-eye-btn"
              aria-label={
                showConfirm
                  ? 'Sembunyikan konfirmasi kata sandi'
                  : 'Lihat konfirmasi kata sandi'
              }
              onClick={() => setShowConfirm((prev) => !prev)}
            >
              {showConfirm ? (
                <EyeOutlineIcon className="icon-18" />
              ) : (
                <EyeOffOutlineIcon className="icon-18" />
              )}
            </button>
          </div>
        </div>

        {errorMessage ? (
          <div className="auth-error-banner" role="alert">
            <ShieldExclamationIcon className="icon-16" />
            <span>{errorMessage}</span>
          </div>
        ) : null}

        {successMessage ? (
          <div className="security-success-banner" role="status">
            <CheckCircleOutlineIcon className="icon-16" />
            <span>{successMessage}</span>
          </div>
        ) : null}

        <button type="submit" className="security-submit-btn">
          Perbarui Kata Sandi
        </button>
      </form>
    </section>
  );
}
