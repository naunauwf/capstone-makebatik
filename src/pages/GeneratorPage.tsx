import { useRef, useState, type DragEvent, type FormEvent } from 'react';
import tipsOrnament from '../assets/figma/tips-ornament.webp';
import {
  GENERATOR_COMPLEXITIES,
  GENERATOR_PALETTE,
  GENERATOR_SAMPLE_RESULTS,
  GENERATOR_STYLES,
  GENERATOR_THEMES,
  sketchSample,
} from '../data/batikCatalog';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  DownloadIcon,
  EditFillIcon,
  HeartIcon,
  LampIcon,
  LeafStrokeIcon,
  RefreshIcon,
  SaveBoxIcon,
  StyleFlowerIcon,
  UploadIcon,
} from '../components/Icons';

const PROMPT_MIN_LENGTH = 3;
const PROMPT_MAX_LENGTH = 500;

export function GeneratorPage() {
  const [inputMode, setInputMode] = useState<'sketch' | 'idea'>('sketch');
  const [ideaPrompt, setIdeaPrompt] = useState('');
  const [sketchPreviewUrl, setSketchPreviewUrl] = useState<string | null>(sketchSample);
  const [sketchFileName, setSketchFileName] = useState<string>('sketsa-bunga.png');
  const [isDragging, setIsDragging] = useState(false);

  const [motifStyle, setMotifStyle] = useState<string>(GENERATOR_STYLES[0]);
  const [motifTheme, setMotifTheme] = useState<string>(GENERATOR_THEMES[0]);
  const [complexity, setComplexity] = useState<string>('Sedang');
  const [paletteColors, setPaletteColors] = useState<string[]>(
    GENERATOR_PALETTE.map((item) => item.hex),
  );
  const [selectedColor, setSelectedColor] = useState<string>(GENERATOR_PALETTE[0].hex);
  const [galleryItems, setGalleryItems] = useState(GENERATOR_SAMPLE_RESULTS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const colorInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelected = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setValidationError('Maks. 10 MB');
      return;
    }
    setValidationError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSketchPreviewUrl(reader.result);
        setSketchFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFileSelected(event.dataTransfer.files[0]);
  };

  const validateInput = (): boolean => {
    const trimmed = ideaPrompt.trim();
    if (inputMode === 'idea') {
      if (trimmed.length < PROMPT_MIN_LENGTH) {
        setValidationError(`Prompt minimal ${PROMPT_MIN_LENGTH} karakter.`);
        return false;
      }
      if (trimmed.length > PROMPT_MAX_LENGTH) {
        setValidationError(`Prompt maksimal ${PROMPT_MAX_LENGTH} karakter.`);
        return false;
      }
      return true;
    }

    if (trimmed.length >= PROMPT_MIN_LENGTH || sketchPreviewUrl) {
      return true;
    }

    setValidationError('Unggah sketsa motif atau tulis ide terlebih dahulu.');
    return false;
  };

  const triggerGeneration = () => {
    if (!validateInput()) return;

    setValidationError(null);
    setGalleryItems((prev) =>
      prev.length > 1 ? [...prev.slice(1), prev[0]!] : prev,
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    triggerGeneration();
  };

  const handleAddCustomColor = (hex: string) => {
    const upper = hex.toUpperCase();
    if (!paletteColors.includes(upper)) {
      setPaletteColors((prev) => [...prev, upper]);
    }
    setSelectedColor(upper);
  };

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="two-col-workspace">
      <section className="workspace-panel workspace-panel--left" aria-label="Konfigurasi Motif">
        <form className="generator-form" onSubmit={handleSubmit}>
          <div className="step-section">
            <div className="step-heading-row">
              <span className="step-badge">1</span>
              <h2 className="step-title">Masukan Ide atau Sketsa</h2>
            </div>

            <div className="segmented-tabs" role="tablist" aria-label="Metode input motif">
              <button
                type="button"
                role="tab"
                aria-selected={inputMode === 'sketch'}
                className={`segmented-tab ${inputMode === 'sketch' ? 'segmented-tab--active' : ''}`}
                onClick={() => {
                  setInputMode('sketch');
                  setValidationError(null);
                }}
              >
                <UploadIcon className="icon-18" />
                <span>Upload Sketsa</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inputMode === 'idea'}
                className={`segmented-tab ${inputMode === 'idea' ? 'segmented-tab--active' : ''}`}
                onClick={() => {
                  setInputMode('idea');
                  setValidationError(null);
                }}
              >
                <EditFillIcon className="icon-18" />
                <span>Tulis Ide</span>
              </button>
            </div>

            {inputMode === 'sketch' ? (
              <div
                className={`dropzone-box ${isDragging ? 'dropzone-box--dragging' : ''}`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
                  className="sr-only"
                  onChange={(event) => handleFileSelected(event.target.files?.[0])}
                />

                <div className="dropzone-copy">
                  <button
                    type="button"
                    className="dropzone-trigger-text"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Unggah sketsa motif di sini
                    <br />
                    atau seret dan lepas file
                  </button>
                  <p className="dropzone-meta">
                    Format: PNG, JPG, SVG <span className="meta-dot" aria-hidden="true" /> Maks. 10 MB
                  </p>
                </div>

                {sketchPreviewUrl ? (
                  <div className="sketch-preview-card">
                    <img
                      src={sketchPreviewUrl}
                      alt={sketchFileName}
                      className="sketch-preview-img"
                    />
                    <button
                      type="button"
                      className="preview-remove-btn"
                      aria-label="Hapus sketsa"
                      onClick={() => setSketchPreviewUrl(null)}
                    >
                      <CloseIcon className="icon-12" />
                    </button>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="idea-box">
                <label htmlFor="batik-idea-prompt" className="sr-only">
                  Tulis Ide Motif Batik
                </label>
                <textarea
                  id="batik-idea-prompt"
                  className="idea-textarea"
                  value={ideaPrompt}
                  onChange={(event) => setIdeaPrompt(event.target.value)}
                  maxLength={PROMPT_MAX_LENGTH}
                />
                <div className="idea-counter-row">
                  <span>
                    {ideaPrompt.trim().length}/{PROMPT_MAX_LENGTH}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="step-section">
            <div className="step-heading-row">
              <span className="step-badge">2</span>
              <h2 className="step-title">Atur Parameter Motif</h2>
            </div>

            <div className="param-two-col">
              <div className="param-field">
                <label htmlFor="motif-style-select" className="param-label">
                  Gaya Motif
                </label>
                <div className="param-select-pill">
                  <StyleFlowerIcon className="param-select-icon" />
                  <select
                    id="motif-style-select"
                    className="param-select"
                    value={motifStyle}
                    onChange={(event) => setMotifStyle(event.target.value)}
                  >
                    {GENERATOR_STYLES.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="param-field">
                <label htmlFor="motif-theme-select" className="param-label">
                  Tema/Unsur
                </label>
                <div className="param-select-pill">
                  <LeafStrokeIcon className="param-select-icon" />
                  <select
                    id="motif-theme-select"
                    className="param-select"
                    value={motifTheme}
                    onChange={(event) => setMotifTheme(event.target.value)}
                  >
                    {GENERATOR_THEMES.map((theme) => (
                      <option key={theme} value={theme}>
                        {theme}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="param-field">
              <span className="param-label">Tingkat Kompeksitas</span>
              <div className="complexity-segmented" role="radiogroup" aria-label="Tingkat Kompeksitas">
                {GENERATOR_COMPLEXITIES.map((item) => {
                  const active = complexity === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`complexity-pill ${active ? 'complexity-pill--active' : ''}`}
                      onClick={() => setComplexity(item)}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="step-section">
            <div className="step-heading-row">
              <span className="step-badge">3</span>
              <h2 className="step-title">Atur Parameter Motif</h2>
            </div>

            <div className="palette-row" role="radiogroup" aria-label="Palet Warna">
              {paletteColors.slice(0, 5).map((hex) => {
                const selected = selectedColor === hex;
                return (
                  <button
                    key={hex}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={`Warna ${hex}`}
                    className={`palette-swatch ${selected ? 'palette-swatch--selected' : ''}`}
                    onClick={() => setSelectedColor(hex)}
                  >
                    <span className="palette-swatch-fill" style={{ backgroundColor: hex }} />
                  </button>
                );
              })}

              <button
                type="button"
                className="palette-add-btn"
                aria-label="Tambah warna"
                onClick={() => colorInputRef.current?.click()}
              >
                +
              </button>
              <input
                ref={colorInputRef}
                type="color"
                className="sr-only"
                value={selectedColor}
                onChange={(event) => handleAddCustomColor(event.target.value)}
              />
            </div>
          </div>

          {validationError ? (
            <div className="inline-alert inline-alert--error" role="alert">
              {validationError}
            </div>
          ) : null}

          <button type="submit" className="primary-cta-btn">
            <span>Generate Motif </span>
            <ArrowRightIcon className="icon-20" />
          </button>
        </form>
      </section>

      <section className="workspace-panel workspace-panel--right" aria-label="Hasil Generasi">
        <div className="results-head-row">
          <h2 className="step-title">Hasil Generasi</h2>
          <div className="count-label-static">
            <span>4 Hasil</span>
            <ChevronDownIcon className="count-select-icon" />
          </div>
        </div>

        <div className="results-grid">
          {galleryItems.map((item) => {
            const isFav = favoriteIds.includes(item.id);
            return (
              <article key={item.id} className="result-tile">
                <img src={item.image} alt={item.title} className="result-tile-img" />
                <button
                  type="button"
                  className={`tile-circle-btn tile-circle-btn--top ${isFav ? 'tile-circle-btn--fav' : ''}`}
                  aria-label={`Favoritkan ${item.title}`}
                  aria-pressed={isFav}
                  onClick={() => toggleFavorite(item.id)}
                >
                  <HeartIcon className="icon-18" />
                </button>
                <a
                  href={item.image}
                  download={`${item.id}.png`}
                  className="tile-circle-btn tile-circle-btn--bottom"
                  aria-label={`Unduh ${item.title}`}
                >
                  <DownloadIcon className="icon-18" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="results-actions-row">
          <button type="button" className="secondary-pill-btn secondary-pill-btn--save">
            <SaveBoxIcon className="icon-18" />
            <span>Simpan ke My Designs</span>
          </button>

          <button
            type="button"
            className="secondary-pill-btn secondary-pill-btn--regen"
            onClick={triggerGeneration}
          >
            <RefreshIcon className="icon-18" />
            <span>Generate Ulang</span>
          </button>

          <button type="button" className="secondary-pill-btn secondary-pill-btn--share">
            <span>Bagikan</span>
          </button>
        </div>

        <div className="tips-banner">
          <div className="tips-icon-wrap">
            <LampIcon className="icon-26" />
          </div>
          <div className="tips-copy">
            <h3 className="tips-title">Tips</h3>
            <p className="tips-desc">
              Gunakan sketsa yang jelas, pilih tema yang sesuai, dan sesuaikan{'\n'}
              kompleksitas untuk mendapat hasil motif yang optimal.
            </p>
          </div>
          <img src={tipsOrnament} alt="" aria-hidden="true" className="tips-ornament" />
        </div>
      </section>
    </div>
  );
}
