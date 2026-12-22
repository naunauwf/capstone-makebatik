import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import landingAboutOrnament from '../assets/figma/landing-about-ornament.webp';
import landingHeroGaruda from '../assets/figma/landing-hero-garuda.webp';
import landingWaveFooter from '../assets/figma/landing-wave-footer.webp';
import logoMakeBatikNavy from '../assets/figma/logo-make-batik-navy.webp';
import { CubeOutlineIcon, LayersIcon, SearchIcon } from '../components/Icons';
import { PUBLIC_PATHS, SECTION_PATHS } from '../data/batikCatalog';

type LandingNavKey = 'beranda' | 'fitur' | 'tentang';

const FEATURES = [
  {
    id: 'generator',
    title: 'AI Motif Generator',
    description: 'Ciptakan motif batik baru sesuai idemu dengan bantuan AI.',
    icon: <LayersIcon className="landing-feature-svg" />,
    to: SECTION_PATHS.generator,
  },
  {
    id: 'similarity',
    title: 'Similarity Checker',
    description: 'Periksa kemiripan desainmu dengan motif batik yang sudah ada.',
    icon: <SearchIcon className="landing-feature-svg" />,
    to: SECTION_PATHS.similarity,
  },
  {
    id: 'mockup',
    title: '3D Batik Mockup',
    description: 'Visualisasikan desain batikmu dalam bentuk 3D yang realistis.',
    icon: <CubeOutlineIcon className="landing-feature-svg" />,
    to: SECTION_PATHS.mockup,
  },
];

export function LandingPage() {
  const [activeNav, setActiveNav] = useState<LandingNavKey>('beranda');
  const navigate = useNavigate();

  function scrollToSection(key: LandingNavKey, id: string) {
    setActiveNav(key);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="landing-page">
      <header className="landing-navbar">
        <div className="landing-navbar-inner">
          <Link
            to={PUBLIC_PATHS.landing}
            className="landing-logo-link"
            onClick={() => scrollToSection('beranda', 'beranda')}
          >
            <img
              src={logoMakeBatikNavy}
              alt="Make Batik"
              className="landing-logo"
            />
          </Link>

          <nav className="landing-nav-links" aria-label="Navigasi Landing Page">
            <button
              type="button"
              className={`landing-nav-link ${activeNav === 'beranda' ? 'landing-nav-link--active' : ''}`}
              onClick={() => scrollToSection('beranda', 'beranda')}
            >
              Beranda
            </button>
            <button
              type="button"
              className={`landing-nav-link ${activeNav === 'fitur' ? 'landing-nav-link--active' : ''}`}
              onClick={() => scrollToSection('fitur', 'fitur')}
            >
              Fitur
            </button>
            <button
              type="button"
              className={`landing-nav-link ${activeNav === 'tentang' ? 'landing-nav-link--active' : ''}`}
              onClick={() => scrollToSection('tentang', 'tentang')}
            >
              Tentang
            </button>
          </nav>

          <div className="landing-nav-actions">
            <Link to={PUBLIC_PATHS.login} className="landing-btn landing-btn--outline">
              Masuk
            </Link>
            <Link to={PUBLIC_PATHS.register} className="landing-btn landing-btn--primary">
              Daftar
            </Link>
          </div>
        </div>
      </header>

      <main className="landing-main">
        <section id="beranda" className="landing-hero">
          <img
            src={landingHeroGaruda}
            alt="Ornamen Garuda Batik"
            className="landing-hero-bg"
          />
          <div className="landing-hero-inner">
            <div className="landing-hero-copy">
              <h1 className="landing-hero-title">
                Kreasikan Batik,
                <br />
                Lestarikan Budaya
              </h1>
              <p className="landing-hero-subtitle">
                Ciptakan motif batik dengan teknologi AI, cek kemiripan, dan
                visualisasikan desainmu dalam 3D.
              </p>
              <button
                type="button"
                className="landing-hero-cta"
                onClick={() => void navigate(PUBLIC_PATHS.login)}
              >
                Mulai Berkreasi
              </button>
            </div>
          </div>
        </section>

        <section id="fitur" className="landing-features">
          <h2 className="landing-section-title">Eksplorasi Fitur Make Batik</h2>
          <div className="landing-features-grid">
            {FEATURES.map((feature) => (
              <Link
                key={feature.id}
                to={feature.to}
                className="landing-feature-card"
              >
                <div className="landing-feature-icon">{feature.icon}</div>
                <div className="landing-feature-body">
                  <h3 className="landing-feature-title">{feature.title}</h3>
                  <p className="landing-feature-desc">{feature.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="tentang" className="landing-about">
          <div className="landing-about-inner">
            <img
              src={landingAboutOrnament}
              alt=""
              aria-hidden="true"
              className="landing-about-ornament"
            />
            <div className="landing-about-copy">
              <h2 className="landing-section-title landing-section-title--left">
                Tradisi Bertemu Teknologi
              </h2>
              <p className="landing-about-text">
                Make Batik hadir untuk mendukung kreativitas perajin, UMKM, dan
                pecinta batik dalam melestarikan warisan budaya Indonesia melalui
                teknologi digital.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <img
          src={landingWaveFooter}
          alt=""
          aria-hidden="true"
          className="landing-footer-wave"
        />
      </footer>
    </div>
  );
}
