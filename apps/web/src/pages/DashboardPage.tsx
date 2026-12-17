import { useNavigate } from 'react-router-dom';
import heroWayang from '../assets/figma/hero-wayang.png';
import { RECENT_PROJECTS, SECTION_PATHS } from '../data/batikCatalog';
import {
  ArrowRightIcon,
  BookSolidIcon,
  ChevronDownIcon,
  CubeSolidIcon,
  EllipsisVerticalIcon,
  FlowerBadgeIcon,
  ImageBoxIcon,
  InfoCircleIcon,
  SearchIcon,
  WandSolidIcon,
} from '../components/Icons';

export function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-stack">
      <section className="hero-banner" aria-label="Sorotan Utama">
        <div className="hero-content">
          <h2 className="hero-heading">
            Wujudkan Ide Motif Batikmu
            {'\n'}
            Bersama <span className="hero-heading-accent">Teknologi AI</span>
          </h2>
          <p className="hero-description">
            Kembangkan motif, cek kemiripan, pelajari makna, {'\n'}
            serta visualisasikan produk batik dalam 3D.
          </p>
          <button
            type="button"
            className="hero-cta-btn"
            onClick={() => void navigate(SECTION_PATHS.generator)}
          >
            <span>Buat Motik Sekarang</span>
            <ArrowRightIcon className="icon-20" />
          </button>
        </div>

        <img
          src={heroWayang}
          alt="Wayang Batik dengan Medali Floral"
          className="hero-artwork"
        />

        <div className="hero-dots" aria-hidden="true">
          <span className="hero-dot hero-dot--active" />
          <span className="hero-dot" />
          <span className="hero-dot" />
          <span className="hero-dot" />
        </div>
      </section>

      <section className="quick-access-section" aria-labelledby="quick-access-title">
        <div className="section-head-row">
          <h2 id="quick-access-title" className="section-title">
            Akses Cepat
          </h2>
          <button
            type="button"
            className="section-link-btn"
            onClick={() => void navigate(SECTION_PATHS.generator)}
          >
            <span>Lihat Semua Fitur </span>
            <ArrowRightIcon className="icon-16" />
          </button>
        </div>

        <div className="quick-access-grid">
          <button
            type="button"
            className="quick-card quick-card--highlight"
            onClick={() => void navigate(SECTION_PATHS.generator)}
          >
            <span className="quick-icon-circle quick-icon-circle--gold">
              <WandSolidIcon className="icon-38" />
            </span>
            <span className="quick-card-text">
              <strong className="quick-card-title">AI Motif{'\n'}Generator</strong>
              <span className="quick-card-desc">
                Kembangkan motif batik {'\n'}dari seketsa atau ide.
              </span>
            </span>
          </button>

          <button
            type="button"
            className="quick-card"
            onClick={() => void navigate(SECTION_PATHS.similarity)}
          >
            <span className="quick-icon-circle">
              <SearchIcon className="icon-40" />
            </span>
            <span className="quick-card-text">
              <strong className="quick-card-title">Similarity{'\n'}Checker</strong>
              <span className="quick-card-desc">
                Periksa kemiripan {'\n'}motif batik
              </span>
            </span>
          </button>

          <button
            type="button"
            className="quick-card"
            onClick={() => void navigate(SECTION_PATHS.information)}
          >
            <span className="quick-icon-circle">
              <BookSolidIcon className="icon-40" />
            </span>
            <span className="quick-card-text">
              <strong className="quick-card-title">Motif{'\n'}Information</strong>
              <span className="quick-card-desc">
                Pelajari sejarah, makna,{'\n'}dan filosofi motif.
              </span>
            </span>
          </button>

          <button
            type="button"
            className="quick-card"
            onClick={() => void navigate(SECTION_PATHS.mockup)}
          >
            <span className="quick-icon-circle">
              <CubeSolidIcon className="icon-42" />
            </span>
            <span className="quick-card-text">
              <strong className="quick-card-title">
                <span className="yeseva-initial">3</span>D Batik {'\n'}Mockup
              </strong>
              <span className="quick-card-desc">
                Visualisasi motif {'\n'}pada model 3D.
              </span>
            </span>
          </button>
        </div>
      </section>

      <section className="dashboard-bottom-grid" aria-label="Ringkasan Proyek dan Statistik">
        <div className="dashboard-panel">
          <div className="panel-head-row">
            <h2 className="section-title">Proyek Terakhir</h2>
            <button
              type="button"
              className="section-link-btn section-link-btn--sm"
              onClick={() => void navigate(SECTION_PATHS.designs)}
            >
              <span>Lihat Semua</span>
              <ArrowRightIcon className="icon-14" />
            </button>
          </div>

          <div className="recent-projects-grid">
            {RECENT_PROJECTS.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-thumb-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-thumb"
                  />
                </div>
                <div className="project-meta-row">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-time">{project.updatedLabel}</p>
                  </div>
                  <button
                    type="button"
                    className="project-menu-btn"
                    aria-label={`Opsi untuk ${project.title}`}
                  >
                    <EllipsisVerticalIcon className="icon-14" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="dashboard-panel dashboard-panel--stats">
          <div className="panel-head-row">
            <h2 className="section-title section-title--stats">Statistik Penggunaan</h2>
            <div className="range-pill-static">
              <span>30 Hari Terakhir</span>
              <ChevronDownIcon className="range-select-icon" />
            </div>
          </div>

          <div className="stats-boxes-grid">
            <div className="stat-box">
              <ImageBoxIcon className="stat-box-icon" />
              <strong className="stat-box-value">12</strong>
              <span className="stat-box-label">Motif Dibuat</span>
            </div>

            <div className="stat-box">
              <SearchIcon className="stat-box-icon" />
              <strong className="stat-box-value">5</strong>
              <span className="stat-box-label">Pemeriksaan</span>
            </div>

            <div className="stat-box">
              <CubeSolidIcon className="stat-box-icon" />
              <strong className="stat-box-value">3</strong>
              <span className="stat-box-label">Mockup 3D</span>
            </div>
          </div>

          <div className="progress-block">
            <div className="progress-title-row">
              <span className="progress-label">Progres Kreativitas</span>
              <InfoCircleIcon className="icon-18" />
            </div>

            <div className="progress-bar-row">
              <FlowerBadgeIcon className="progress-flower-icon" />
              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={70}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="progress-fill" style={{ width: '70%' }} />
              </div>
              <strong className="progress-percent">70%</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
