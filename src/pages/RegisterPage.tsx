import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authCornerOrnament from '../assets/figma/auth-corner-ornament.webp';
import authRegisterBg from '../assets/figma/auth-register-bg.webp';
import logoMakeBatikNavy from '../assets/figma/logo-make-batik-navy.webp';
import {
  EyeOffOutlineIcon,
  EyeOutlineIcon,
  LockIcon,
  MailIcon,
  ShieldExclamationIcon,
  UserIcon,
} from '../components/Icons';
import { PUBLIC_PATHS, SECTION_PATHS } from '../data/batikCatalog';

export function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMessage('Mohon lengkapi nama lengkap dan email aktif kamu.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('Password minimal terdiri dari 8 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Konfirmasi password tidak cocok. Silakan coba lagi.');
      return;
    }
    setErrorMessage('');
    void navigate(SECTION_PATHS.dashboard);
  }

  return (
    <div className="auth-page auth-page--register">
      <img
        src={authRegisterBg}
        alt=""
        aria-hidden="true"
        className="auth-bg-image"
      />

      <main className="auth-card auth-card--register">
        <img
          src={authCornerOrnament}
          alt=""
          aria-hidden="true"
          className="auth-card-corner auth-card-corner--tr"
        />

        <div className="auth-card-content">
          <Link to={PUBLIC_PATHS.landing} className="auth-logo-link">
            <img src={logoMakeBatikNavy} alt="Make Batik" className="auth-logo" />
          </Link>

          <h1 className="auth-title">Buat Akun Baru</h1>
          <p className="auth-subtitle">
            Daftar sekarang dan mulai eksplorasi kreasi batikmu dengan teknologi AI.
          </p>

          <form className="auth-form auth-form--compact" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="register-name" className="auth-label">
                Nama Lengkap
              </label>
              <div className="auth-input-wrap">
                <UserIcon className="auth-input-icon" />
                <input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Masukkan nama lengkap"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="auth-input"
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="register-email" className="auth-label">
                Email
              </label>
              <div className="auth-input-wrap">
                <MailIcon className="auth-input-icon" />
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Masukkan email aktif"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="auth-input"
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="register-password" className="auth-label">
                Password
              </label>
              <div className="auth-input-wrap">
                <LockIcon className="auth-input-icon" />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Buat password (min. 8 karakter)"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="auth-input"
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeOutlineIcon className="icon-20" />
                  ) : (
                    <EyeOffOutlineIcon className="icon-20" />
                  )}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="register-confirm-password" className="auth-label">
                Konfirmasi Password
              </label>
              <div className="auth-input-wrap">
                <LockIcon className="auth-input-icon" />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Ulangi password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="auth-input"
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  aria-label={
                    showConfirmPassword
                      ? 'Sembunyikan konfirmasi password'
                      : 'Lihat konfirmasi password'
                  }
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                >
                  {showConfirmPassword ? (
                    <EyeOutlineIcon className="icon-20" />
                  ) : (
                    <EyeOffOutlineIcon className="icon-20" />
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

            <button type="submit" className="auth-submit-btn">
              Daftar
            </button>
          </form>

          <p className="auth-footer-text auth-footer-text--register">
            Sudah punya akun?{' '}
            <Link to={PUBLIC_PATHS.login} className="auth-footer-link">
              Masuk
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
