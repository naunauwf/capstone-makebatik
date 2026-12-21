import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import simFollowupOrnament from '../assets/figma/sim-followup-ornament.png';
import {
  SECTION_PATHS,
  SIMILARITY_DEFAULT_PREVIEW,
  SIMILARITY_SAMPLE_MATCHES,
} from '../data/batikCatalog';
import {
  ArrowRightIcon,
  BookOpenIcon,
  ChevronDownIcon,
  CloseIcon,
  FolderOpenIcon,
  InfoCircleIcon,
  PinIcon,
  SearchIcon,
  UploadIcon,
} from '../components/Icons';

export function SimilarityPage() {
  const navigate = useNavigate();
  const [sourceTab, setSourceTab] = useState<'upload' | 'designs'>('upload');
  const [uploadedPreview, setUploadedPreview] = useState<{
    fileName: string;
    sizeLabel: string;
    image: string;
  } | null>(SIMILARITY_DEFAULT_PREVIEW);
  const [checkMode, setCheckMode] = useState<'whole' | 'part'>('whole');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const mb = (file.size / (1024 * 1024)).toFixed(1).replace('.', ',');
        setUploadedPreview({
          fileName: file.name,
          sizeLabel: `${mb} MB`,
          image: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const ringAngle = (72 / 100) * 360;

  return (
    <div className="two-col-workspace">
      <section
        className="workspace-panel workspace-panel--left"
        aria-label="Unggah dan Pengaturan Pemeriksaan"
      >
        <div className="generator-form">
          <div className="step-section">
            <div className="step-heading-row">
              <span className="step-badge">1</span>
              <h2 className="step-title">Unggah Motif</h2>
            </div>

            <div className="segmented-tabs" role="tablist" aria-label="Sumber motif">
              <button
                type="button"
                role="tab"
                aria-selected={sourceTab === 'upload'}
                className={`segmented-tab ${sourceTab === 'upload' ? 'segmented-tab--active' : ''}`}
                onClick={() => setSourceTab('upload')}
              >
                <UploadIcon className="icon-18" />
                <span>Upload Gambar</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={sourceTab === 'designs'}
                className={`segmented-tab ${sourceTab === 'designs' ? 'segmented-tab--active' : ''}`}
                onClick={() => setSourceTab('designs')}
              >
                <FolderOpenIcon className="icon-18" />
                <span>Pilih dari MY Designs</span>
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.webp,image/*"
              className="sr-only"
              onChange={(event) => handleFileChange(event.target.files?.[0])}
            />

            <div className="similarity-dropzone">
              {uploadedPreview ? (
                <>
                  <div className="similarity-preview-wrap">
                    <img
                      src={uploadedPreview.image}
                      alt={uploadedPreview.fileName}
                      className="similarity-preview-img"
                    />
                    <button
                      type="button"
                      className="similarity-remove-btn"
                      aria-label="Hapus gambar motif"
                      onClick={() => setUploadedPreview(null)}
                    >
                      <CloseIcon className="icon-14" />
                    </button>
                  </div>
                  <p className="similarity-filename">
                    {uploadedPreview.fileName} ({uploadedPreview.sizeLabel})
                  </p>
                </>
              ) : (
                <button
                  type="button"
                  className="dropzone-trigger-text"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Pilih Gambar
                </button>
              )}
            </div>
          </div>

          <div className="step-section">
            <div className="step-heading-row">
              <span className="step-badge">2</span>
              <h2 className="step-title">Atur Pemeriksa</h2>
            </div>

            <div className="param-field">
              <div className="label-with-info">
                <span className="param-label">Jenis Pemeriksa</span>
                <InfoCircleIcon className="icon-16" />
              </div>

              <div className="radio-pill-row" role="radiogroup" aria-label="Jenis Pemeriksa">
                <button
                  type="button"
                  role="radio"
                  aria-checked={checkMode === 'whole'}
                  className="radio-pill-option"
                  onClick={() => setCheckMode('whole')}
                >
                  <span
                    className={`radio-circle ${checkMode === 'whole' ? 'radio-circle--active' : ''}`}
                  />
                  <span>Seluruh Motif</span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={checkMode === 'part'}
                  className="radio-pill-option"
                  onClick={() => setCheckMode('part')}
                >
                  <span
                    className={`radio-circle ${checkMode === 'part' ? 'radio-circle--active' : ''}`}
                  />
                  <span>Pola/Unsur Tertentu</span>
                </button>
              </div>
            </div>
          </div>

          <button type="button" className="primary-cta-btn">
            <SearchIcon className="icon-20" />
            <span>Periksa Kemiripan</span>
            <ArrowRightIcon className="icon-20" />
          </button>
        </div>
      </section>

      <section className="workspace-panel workspace-panel--right" aria-label="Hasil Pemeriksaan">
        <h2 className="step-title">Hasil Pemeriksaan</h2>

        <div className="similarity-summary-row">
          <div
            className="similarity-gauge"
            style={{
              background: `conic-gradient(rgba(209, 156, 80, 0.82) 0deg ${ringAngle}deg, #ede7e0 ${ringAngle}deg 360deg)`,
            }}
            role="img"
            aria-label="72% Tingkat Kemiripan"
          >
            <div className="similarity-gauge-inner">
              <strong className="similarity-gauge-value">72%</strong>
              <span className="similarity-gauge-label">Tingkat{'\n'}Kemiripan</span>
            </div>
          </div>

          <div className="similarity-disclaimer-box">
            <InfoCircleIcon className="disclaimer-icon" />
            <p className="disclaimer-text">
              Hasil ini menunjukkan tingkat kemiripan motif dengan beberapa motif dalam
              database. <strong>Bukan berati plagiarisme</strong>, mohon periksa kembali
              kesesuaian konteks, makna, dan aturan penggunaan motif.
            </p>
          </div>
        </div>

        <div className="results-head-row">
          <h3 className="step-title">Motif Serupa dari Database</h3>
          <div className="count-label-static">
            <span>4 Hasil Terkait</span>
            <ChevronDownIcon className="count-select-icon" />
          </div>
        </div>

        <div className="similarity-matches-grid">
          {SIMILARITY_SAMPLE_MATCHES.map((match) => (
            <article key={match.id} className="similarity-match-card">
              <div className="match-thumb-wrap">
                <img src={match.image} alt={match.title} className="match-thumb-img" />
                <span className="match-percent-badge">{match.similarityPercent}%</span>
              </div>
              <h4 className="match-title">{match.title}</h4>
              <p className="match-origin">
                <PinIcon className="icon-16" />
                <span>{match.origin}</span>
              </p>
              <button
                type="button"
                className="match-detail-btn"
                onClick={() => void navigate(SECTION_PATHS.information)}
              >
                <span>Lihat Detail</span>
                <ArrowRightIcon className="icon-16" />
              </button>
            </article>
          ))}
        </div>

        <div className="followup-banner">
          <div className="followup-icon-wrap">
            <BookOpenIcon className="icon-26" />
          </div>
          <div className="followup-copy">
            <h3 className="tips-title">Saran Tindak Lanjut</h3>
            <p className="tips-desc">
              Pelajari makna dan asal-usul motif serupa untuk {'\n'}
              memastikan keaslian dan  kesesuaian penggunannya.
            </p>
          </div>
          <button
            type="button"
            className="followup-cta-btn"
            onClick={() => void navigate(SECTION_PATHS.information)}
          >
            <span>Lihat Referensi Model</span>
            <ArrowRightIcon className="icon-16" />
          </button>
          <img
            src={simFollowupOrnament}
            alt=""
            aria-hidden="true"
            className="followup-ornament"
          />
        </div>
      </section>
    </div>
  );
}
