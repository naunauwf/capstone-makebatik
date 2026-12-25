import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authCornerOrnament from '../assets/figma/auth-corner-ornament.webp';
import authLoginBg from '../assets/figma/auth-login-bg.webp';
import logoMakeBatikNavy from '../assets/figma/logo-make-batik-navy.webp';
import {
  EyeOffOutlineIcon,
  EyeOutlineIcon,
  LockIcon,
  MailIcon,
  ShieldExclamationIcon,
} from '../components/Icons';
import { PUBLIC_PATHS, SECTION_PATHS } from '../data/batikCatalog';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
      if (!email.trim() || !password.trim()) {
        setErrorMessage(
          'Email atau kata sandi yang anda masukkan salah. Silakan coba lagi.',
        );
        return;
    }
    setErrorMessage('');
    void navigate(SECTION_PATHS.dashboard);
  }

  return (
    <div className="auth-page">
      <img
        src={authLoginBg}
        alt=""
        aria-hidden="true"
        className="auth-bg-image"
      />

      <main className="auth-card">
        <img
          src={authCornerOrnament}
          alt=""
          aria-hidden="true"
          className="auth-card-corner auth-card-corner--tr"
        />
        <img
          src={authCornerOrnament}
          alt=""
          aria-hidden="true"
          className="auth-card-corner auth-card-corner--bl"
        />

        <div className="auth-card-content">
          <Link to={PUBLIC_PATHS.landing} className="auth-logo-link">
            <img src={logoMakeBatikNavy} alt="Make Batik" className="auth-logo" />
          </Link>

          <h1 className="auth-title">Masuk ke Make Batik</h1>
          <p className="auth-subtitle">
            Lanjutkan untuk membuat, mengeksplorasi, dan mengelola desain batikmu.
          </p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="login-email" className="auth-label">
                Email
              </label>
              <div className="auth-input-wrap">
                <MailIcon className="auth-input-icon" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Masukkan email kamu"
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
              <label htmlFor="login-password" className="auth-label">
                Kata Sandi
              </label>
              <div className="auth-input-wrap">
                <LockIcon className="auth-input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi"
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
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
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

            {errorMessage ? (
              <div className="auth-error-banner" role="alert">
                <ShieldExclamationIcon className="icon-16" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            <div className="auth-forgot-row">
              <Link to={SECTION_PATHS.settings} className="auth-forgot-link">
                Lupa kata Sandi?
              </Link>
            </div>

            <button type="submit" className="auth-submit-btn">
              Masuk
            </button>
          </form>

          <div className="auth-divider">
            <span>atau</span>
          </div>

          <p className="auth-footer-text">
            Belum punya akun?{' '}
            <Link to={PUBLIC_PATHS.register} className="auth-footer-link">
              Daftar
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
