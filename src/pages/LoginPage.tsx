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
import {
  AUTH_LIMITS,
  extractFieldErrors,
  loginSchema,
  type FieldErrors,
  type LoginInput,
} from '../schemas/auth';

type LoginField = keyof LoginInput;

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<LoginField>>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  function clearFieldError(field: LoginField) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formError) setFormError('');
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (isSubmitting) return;

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors<LoginField>(parsed.error));
      setFormError('');
      return;
    }

    setFieldErrors({});
    setFormError('');
    setIsSubmitting(true);

    // TODO: Ganti dengan pemanggilan REST API auth login backend.
    // Jika backend mengembalikan 401, tampilkan pesan umum:
    // setFormError('Email atau kata sandi salah. Silakan coba lagi.');
    void navigate(SECTION_PATHS.dashboard);
    setIsSubmitting(false);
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
              <div
                className={`auth-input-wrap ${fieldErrors.email ? 'auth-input-wrap--invalid' : ''}`}
              >
                <MailIcon className="auth-input-icon" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  maxLength={AUTH_LIMITS.emailMax}
                  placeholder="Masukkan email kamu"
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  className="auth-input"
                />
              </div>
              {fieldErrors.email ? (
                <p id="login-email-error" className="auth-field-error" role="alert">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div className="auth-field">
              <label htmlFor="login-password" className="auth-label">
                Kata Sandi
              </label>
              <div
                className={`auth-input-wrap ${fieldErrors.password ? 'auth-input-wrap--invalid' : ''}`}
              >
                <LockIcon className="auth-input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  maxLength={AUTH_LIMITS.passwordMax}
                  placeholder="Masukkan kata sandi"
                  value={password}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={
                    fieldErrors.password ? 'login-password-error' : undefined
                  }
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearFieldError('password');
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
              {fieldErrors.password ? (
                <p id="login-password-error" className="auth-field-error" role="alert">
                  {fieldErrors.password}
                </p>
              ) : null}
            </div>

            {formError ? (
              <div className="auth-error-banner" role="alert">
                <ShieldExclamationIcon className="icon-16" />
                <span>{formError}</span>
              </div>
            ) : null}

            <div className="auth-forgot-row">
              <Link to={SECTION_PATHS.settings} className="auth-forgot-link">
                Lupa kata Sandi?
              </Link>
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Memproses...' : 'Masuk'}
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
