import { useRef, useState } from 'react';
import {
  MOTIF_COLLECTION_ITEMS,
  mockupShirt3d,
} from '../data/batikCatalog';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CubeIcon,
  DownloadIcon,
  ExpandIcon,
  FolderOpenIcon,
  HeartIcon,
  LayersIcon,
  PictureIcon,
  Rotate360Icon,
  SaveBoxIcon,
  UploadIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from '../components/Icons';

export function Mockup3DPage() {
  const [selectedMotif, setSelectedMotif] = useState<{
    title: string;
    image: string;
  } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedMotif({ title: file.name, image: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePickFromDesigns = () => {
    const next = MOTIF_COLLECTION_ITEMS[0];
    if (next) {
      setSelectedMotif({ title: next.title, image: next.image });
    }
  };

  return (
    <div className="mockup-page-stack">
      <div className="mockup-top-grid">
        <section className="mockup-left-card" aria-label="Pilih Motif">
          <div className="mockup-panel-head">
            <LayersIcon className="icon-20" />
            <h2 className="mockup-panel-title">Pilih Motif</h2>
          </div>

          <div className="mockup-selected-box">
            {selectedMotif ? (
              <>
                <img
                  src={selectedMotif.image}
                  alt={selectedMotif.title}
                  className="mockup-selected-thumb"
                />
                <div className="mockup-selected-copy">
                  <strong>{selectedMotif.title}</strong>
                  <span>Motif siap diterapkan pada mockup 3D.</span>
                </div>
              </>
            ) : (
              <>
                <div className="mockup-empty-thumb">
                  <PictureIcon className="icon-26" />
                </div>
                <div className="mockup-selected-copy">
                  <strong>Belum ada motif dipilih</strong>
                  <span>Silahkan pilih atau upload motif.</span>
                </div>
              </>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.svg,image/*"
            className="sr-only"
            onChange={(event) => handleFileChange(event.target.files?.[0])}
          />

          <button
            type="button"
            className="mockup-upload-zone"
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadIcon className="icon-20" />
            <strong className="mockup-upload-title">Upload Motif</strong>
            <span className="mockup-upload-sub">PNG, JPG (maks, 10 MB)</span>
            <span className="mockup-upload-meta">
              Format: PNG, JPG, SVG • Maks. 10 MB
            </span>
          </button>

          <button
            type="button"
            className="mockup-picker-btn"
            onClick={handlePickFromDesigns}
          >
            <span className="mockup-picker-btn-left">
              <FolderOpenIcon className="icon-18" />
              <span>Pilih dari My Designs</span>
            </span>
            <ChevronRightIcon className="icon-14" />
          </button>

          <div className="mockup-divider" />

          <button
            type="button"
            className={`mockup-generate-btn ${selectedMotif ? 'mockup-generate-btn--ready' : ''}`}
            disabled={!selectedMotif}
          >
            <CubeIcon className="icon-20" />
            <span>Buat Mockup 3D </span>
          </button>
        </section>

        <section className="mockup-stage-card" aria-label="Pratinjau 3D">
          <div className="mockup-stage-inner">
            <span className="mockup-preview-badge">
              <CubeIcon className="icon-16" />
              <span>Pratinjau 3D</span>
            </span>

            <button
              type="button"
              className="mockup-expand-btn"
              aria-label="Perbesar pratinjau"
              onClick={() => setZoom((z) => (z < 1.2 ? 1.2 : 1))}
            >
              <ExpandIcon className="icon-18" />
            </button>

            <button
              type="button"
              className="mockup-carousel-arrow mockup-carousel-arrow--left"
              aria-label="Putar ke kiri"
              onClick={() => setRotationDeg((deg) => deg - 45)}
            >
              <ChevronLeftIcon className="icon-16" />
            </button>

            <img
              src={mockupShirt3d}
              alt="Kemeja Putih Berputar di Podium Kayu"
              className="mockup-shirt-img"
              style={{
                transform: `scale(${zoom}) rotate(${rotationDeg}deg)`,
              }}
            />

            <button
              type="button"
              className="mockup-carousel-arrow mockup-carousel-arrow--right"
              aria-label="Putar ke kanan"
              onClick={() => setRotationDeg((deg) => deg + 45)}
            >
              <ChevronRightIcon className="icon-16" />
            </button>

            <div className="mockup-controls-bar" role="toolbar" aria-label="Kontrol 3D">
              <button
                type="button"
                className="mockup-control-btn"
                onClick={() => setRotationDeg((deg) => deg + 90)}
              >
                <Rotate360Icon className="icon-18" />
                <span>360°</span>
              </button>
              <span className="mockup-control-sep" aria-hidden="true" />
              <button
                type="button"
                className="mockup-control-btn"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.1).toFixed(2))))}
              >
                <ZoomOutIcon className="icon-18" />
                <span>Zoom -</span>
              </button>
              <span className="mockup-control-sep" aria-hidden="true" />
              <button
                type="button"
                className="mockup-control-btn"
                onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
              >
                <ZoomInIcon className="icon-18" />
                <span>Zoom +</span>
              </button>
              <span className="mockup-control-sep" aria-hidden="true" />
              <button
                type="button"
                className="mockup-control-btn"
                onClick={() => {
                  setZoom(1);
                  setRotationDeg(0);
                }}
              >
                <Rotate360Icon className="icon-18" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <section className="mockup-bottom-bar" aria-label="Hasil Mockup">
        <div className="mockup-bottom-info">
          <PictureIcon className="icon-26" />
          <div>
            <h2 className="mockup-bottom-title">Hasil Mockup</h2>
            <p className="mockup-bottom-desc">
              Hasil visualisasi mockup akan ditampilkan di sini setelah di buat.
            </p>
          </div>
        </div>

        <div className="mockup-bottom-actions">
          <a
            href={mockupShirt3d}
            download="mockup-batik-3d.png"
            className="mockup-action-btn"
          >
            <DownloadIcon className="icon-18" />
            <span>Unduh</span>
          </a>

          <button
            type="button"
            className="mockup-action-btn"
            aria-pressed={isFavorite}
            onClick={() => setIsFavorite((f) => !f)}
          >
            <HeartIcon className={`icon-18 ${isFavorite ? 'heart-filled' : ''}`} />
            <span>Favorit</span>
          </button>

          <button type="button" className="mockup-action-btn mockup-action-btn--wide">
            <SaveBoxIcon className="icon-18" />
            <span>Simpan ke My Designs</span>
          </button>
        </div>
      </section>
    </div>
  );
}
