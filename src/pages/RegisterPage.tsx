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
import {
  AUTH_LIMITS,
  extractFieldErrors,
  registerSchema,
  type FieldErrors,
  type RegisterInput,
} from '../schemas/auth';

type RegisterField = keyof RegisterInput;

export function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<RegisterField>>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  function clearFieldError(field: RegisterField) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formError) setFormError('');
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (isSubmitting) return;

    const parsed = registerSchema.safeParse({
      fullName,
      email,
      password,
      confirmPassword,
    });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors<RegisterField>(parsed.error));
      setFormError('');
      return;
    }

    setFieldErrors({});
    setFormError('');
    setIsSubmitting(true);

    // TODO: Ganti dengan pemanggilan REST API auth register backend.
    void navigate(SECTION_PATHS.dashboard);
    setIsSubmitting(false);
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
                Username
              </label>
              <div
                className={`auth-input-wrap ${fieldErrors.fullName ? 'auth-input-wrap--invalid' : ''}`}
              >
                <UserIcon className="auth-input-icon" />
                <input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  maxLength={AUTH_LIMITS.nameMax}
                  placeholder="Masukkan Username"
                  value={fullName}
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={
                    fieldErrors.fullName ? 'register-name-error' : undefined
                  }
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearFieldError('fullName');
                  }}
                  className="auth-input"
                />
              </div>
              {fieldErrors.fullName ? (
                <p id="register-name-error" className="auth-field-error" role="alert">
                  {fieldErrors.fullName}
                </p>
              ) : null}
            </div>

            <div className="auth-field">
              <label htmlFor="register-email" className="auth-label">
                Email
              </label>
              <div
                className={`auth-input-wrap ${fieldErrors.email ? 'auth-input-wrap--invalid' : ''}`}
              >
                <MailIcon className="auth-input-icon" />
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  maxLength={AUTH_LIMITS.emailMax}
                  placeholder="Masukkan email aktif"
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={
                    fieldErrors.email ? 'register-email-error' : undefined
                  }
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  className="auth-input"
                />
              </div>
              {fieldErrors.email ? (
                <p id="register-email-error" className="auth-field-error" role="alert">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div className="auth-field">
              <label htmlFor="register-password" className="auth-label">
                Password
              </label>
              <div
                className={`auth-input-wrap ${fieldErrors.password ? 'auth-input-wrap--invalid' : ''}`}
              >
                <LockIcon className="auth-input-icon" />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  maxLength={AUTH_LIMITS.passwordMax}
                  placeholder="Buat password (min. 8 karakter, huruf & angka)"
                  value={password}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={
                    fieldErrors.password ? 'register-password-error' : undefined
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
              {fieldErrors.password ? (
                <p id="register-password-error" className="auth-field-error" role="alert">
                  {fieldErrors.password}
                </p>
              ) : null}
            </div>

            <div className="auth-field">
              <label htmlFor="register-confirm-password" className="auth-label">
                Konfirmasi Password
              </label>
              <div
                className={`auth-input-wrap ${fieldErrors.confirmPassword ? 'auth-input-wrap--invalid' : ''}`}
              >
                <LockIcon className="auth-input-icon" />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  maxLength={AUTH_LIMITS.passwordMax}
                  placeholder="Ulangi password"
                  value={confirmPassword}
                  aria-invalid={Boolean(fieldErrors.confirmPassword)}
                  aria-describedby={
                    fieldErrors.confirmPassword
                      ? 'register-confirm-password-error'
                      : undefined
                  }
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearFieldError('confirmPassword');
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
              {fieldErrors.confirmPassword ? (
                <p
                  id="register-confirm-password-error"
                  className="auth-field-error"
                  role="alert"
                >
                  {fieldErrors.confirmPassword}
                </p>
              ) : null}
            </div>

            {formError ? (
              <div className="auth-error-banner" role="alert">
                <ShieldExclamationIcon className="icon-16" />
                <span>{formError}</span>
              </div>
            ) : null}

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Memproses...' : 'Daftar'}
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
