import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  INITIAL_ADMIN_MOTIFS,
  MOTIF_CATEGORIES,
  type AdminMotifItem,
} from '../../data/adminData';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  PencilLineIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
  UploadIcon,
} from '../../components/Icons';

const PAGE_SIZE = 3;

interface MotifFormState {
  name: string;
  origin: string;
  category: string;
  image: string;
}

const EMPTY_FORM: MotifFormState = {
  name: '',
  origin: '',
  category: '',
  image: '',
};

export function AdminMotifsPage() {
  const [motifs, setMotifs] = useState<AdminMotifItem[]>(INITIAL_ADMIN_MOTIFS);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editingMotif, setEditingMotif] = useState<AdminMotifItem | null>(null);
  const [formState, setFormState] = useState<MotifFormState>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<AdminMotifItem | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredMotifs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return motifs;
    return motifs.filter(
      (motif) =>
        motif.name.toLowerCase().includes(query) ||
        motif.origin.toLowerCase().includes(query) ||
        motif.category.toLowerCase().includes(query),
    );
  }, [motifs, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredMotifs.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageMotifs = filteredMotifs.slice(startIndex, startIndex + PAGE_SIZE);

  const displayStart = filteredMotifs.length === 0 ? 0 : startIndex + 1;
  const displayEnd = Math.min(startIndex + PAGE_SIZE, filteredMotifs.length);

  function openAddModal() {
    setEditingMotif(null);
    setFormState(EMPTY_FORM);
    setFormOpen(true);
  }

  function openEditModal(motif: AdminMotifItem) {
    setEditingMotif(motif);
    setFormState({
      name: motif.name,
      origin: motif.origin,
      category: motif.category,
      image: motif.image,
    });
    setFormOpen(true);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormState((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmitForm(event: FormEvent) {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedOrigin = formState.origin.trim();
    if (!trimmedName || !trimmedOrigin || !formState.category) return;

    if (editingMotif) {
      setMotifs((prev) =>
        prev.map((item) =>
          item.id === editingMotif.id
            ? {
                ...item,
                name: trimmedName,
                origin: trimmedOrigin,
                category: formState.category,
                image: formState.image || item.image,
              }
            : item,
        ),
      );
    } else {
      const fallbackImage = motifs[0]?.image ?? '';
      const newItem: AdminMotifItem = {
        id: `motif-${Date.now()}`,
        name: trimmedName,
        origin: trimmedOrigin,
        category: formState.category,
        image: formState.image || fallbackImage,
      };
      setMotifs((prev) => [newItem, ...prev]);
      setCurrentPage(1);
    }

    setFormOpen(false);
    setEditingMotif(null);
    setFormState(EMPTY_FORM);
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    setMotifs((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <div className="admin-motifs-page">
      <section className="admin-card admin-panel-card" aria-labelledby="admin-motifs-heading">
        <div className="admin-panel-head">
          <h2 id="admin-motifs-heading" className="admin-panel-title">
            Daftar Motif
          </h2>
          <p className="admin-panel-subtitle">Total {motifs.length} Motif</p>
        </div>

        <div className="admin-toolbar">
          <label className="admin-search-box">
            <SearchIcon className="icon-18 admin-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Cari motif batik..."
              className="admin-search-input"
            />
          </label>

          <button
            type="button"
            className="admin-add-motif-btn"
            onClick={openAddModal}
          >
            <PlusIcon className="icon-16" />
            <span>Tambah Motif</span>
          </button>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table admin-table--motifs">
            <thead>
              <tr>
                <th>Nama Motif</th>
                <th>Asal Daerah</th>
                <th>Kategori</th>
                <th className="admin-col-action">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pageMotifs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="admin-table-empty">
                    Tidak ada motif yang sesuai dengan pencarian.
                  </td>
                </tr>
              ) : (
                pageMotifs.map((motif) => (
                  <tr key={motif.id}>
                    <td>
                      <div className="admin-motif-cell">
                        <img
                          src={motif.image}
                          alt={motif.name}
                          className="admin-motif-thumb"
                        />
                        <span className="admin-motif-name">{motif.name}</span>
                      </div>
                    </td>
                    <td>{motif.origin}</td>
                    <td>{motif.category}</td>
                    <td className="admin-col-action">
                      <div className="admin-motif-actions">
                        <button
                          type="button"
                          className="admin-icon-action-btn"
                          aria-label={`Edit motif ${motif.name}`}
                          onClick={() => openEditModal(motif)}
                        >
                          <PencilLineIcon className="icon-16" />
                        </button>
                        <button
                          type="button"
                          className="admin-icon-action-btn admin-icon-action-btn--delete"
                          aria-label={`Hapus motif ${motif.name}`}
                          onClick={() => setDeleteTarget(motif)}
                        >
                          <TrashIcon className="icon-16" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="admin-pagination-bar">
        <span className="admin-pagination-summary">
          Menampilkan {displayStart}-{displayEnd} dari {filteredMotifs.length} motif
        </span>

        <div className="admin-pagination-controls" aria-label="Navigasi halaman">
          <button
            type="button"
            className="admin-page-btn"
            disabled={safePage <= 1}
            aria-label="Halaman sebelumnya"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeftIcon className="icon-14" />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`admin-page-btn ${safePage === page ? 'admin-page-btn--active' : ''}`}
              aria-current={safePage === page ? 'page' : undefined}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            className="admin-page-btn"
            disabled={safePage >= totalPages}
            aria-label="Halaman berikutnya"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            <ChevronRightIcon className="icon-14" />
          </button>
        </div>
      </div>

      {formOpen ? (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-motif-form-title"
          onClick={() => setFormOpen(false)}
        >
          <div className="admin-form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-form-modal-header">
              <h2 id="admin-motif-form-title" className="admin-form-modal-title">
                {editingMotif ? 'Edit Motif' : 'Tambah Motif'}
              </h2>
              <button
                type="button"
                className="admin-form-modal-close"
                aria-label="Tutup modal"
                onClick={() => setFormOpen(false)}
              >
                <CloseIcon className="icon-14" />
              </button>
            </div>

            <form className="admin-form-modal-body" onSubmit={handleSubmitForm}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleFileChange}
              />

              {formState.image ? (
                <div className="admin-upload-row">
                  <img
                    src={formState.image}
                    alt="Preview motif"
                    className="admin-upload-preview"
                  />
                  <button
                    type="button"
                    className="admin-upload-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <UploadIcon className="icon-16" />
                    <span>Ganti Gambar</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="admin-upload-btn admin-upload-btn--full"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <UploadIcon className="icon-16" />
                  <span>Upload Gambar Motif</span>
                </button>
              )}

              <div className="admin-form-field">
                <label htmlFor="motif-name-input">Nama Motif</label>
                <input
                  id="motif-name-input"
                  type="text"
                  required
                  placeholder="Masukkan nama motif"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="motif-origin-input">Asal Daerah</label>
                <input
                  id="motif-origin-input"
                  type="text"
                  required
                  placeholder="Masukkan asal daerah"
                  value={formState.origin}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, origin: e.target.value }))
                  }
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="motif-category-select">Kategori</label>
                <select
                  id="motif-category-select"
                  required
                  value={formState.category}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, category: e.target.value }))
                  }
                >
                  <option value="">Pilih kategori</option>
                  {MOTIF_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-form-modal-actions">
                <button
                  type="button"
                  className="admin-btn admin-btn--outline admin-btn--compact"
                  onClick={() => setFormOpen(false)}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn--primary admin-btn--compact"
                >
                  {editingMotif ? 'Simpan Perubahan' : 'Simpan Motif'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {deleteTarget ? (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-delete-motif-title"
          onClick={() => setDeleteTarget(null)}
        >
          <div className="admin-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <h2 id="admin-delete-motif-title" className="admin-confirm-title">
              Hapus Motif?
            </h2>
            <p className="admin-confirm-desc">
              Motif {deleteTarget.name} akan dihapus dari database
            </p>
            <div className="admin-confirm-actions">
              <button
                type="button"
                className="admin-btn admin-btn--outline"
                onClick={() => setDeleteTarget(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                onClick={handleConfirmDelete}
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
