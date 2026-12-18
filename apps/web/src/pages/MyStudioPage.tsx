import { useState } from 'react';
import { MOTIF_COLLECTION_ITEMS } from '../data/batikCatalog';
import {
  CalendarIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  HistoryIcon,
  PictureIcon,
  SearchIcon,
} from '../components/Icons';

type StudioTab = 'designs' | 'history' | 'favorites';

export function MyStudioPage() {
  const [activeTab, setActiveTab] = useState<StudioTab>('designs');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua Katagori');
  const [sortOrder, setSortOrder] = useState('Terbaru');
  const [activePage, setActivePage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(
    MOTIF_COLLECTION_ITEMS.filter((item) => item.defaultFavorite).map((item) => item.id),
  );

  const categories = [
    'Semua Katagori',
    ...Array.from(new Set(MOTIF_COLLECTION_ITEMS.map((item) => item.category))),
  ];

  const baseList =
    activeTab === 'favorites'
      ? MOTIF_COLLECTION_ITEMS.filter((item) => favoriteIds.includes(item.id))
      : MOTIF_COLLECTION_ITEMS;

  const filteredItems = baseList.filter((item) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'Semua Katagori' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedItems =
    sortOrder === 'Terbaru' ? filteredItems : [...filteredItems].reverse();

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="catalog-page-stack">
      <div className="studio-tabs-row" role="tablist" aria-label="Kategori My Studio">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'designs'}
          className={`studio-pill-tab ${activeTab === 'designs' ? 'studio-pill-tab--active' : ''}`}
          onClick={() => setActiveTab('designs')}
        >
          <PictureIcon className="icon-18" />
          <span>My Designs</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'history'}
          className={`studio-pill-tab ${activeTab === 'history' ? 'studio-pill-tab--active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <HistoryIcon className="icon-18" />
          <span>History</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'favorites'}
          className={`studio-pill-tab ${activeTab === 'favorites' ? 'studio-pill-tab--active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          <HeartIcon className="icon-18" />
          <span>Favorit</span>
        </button>
      </div>

      <div className="studio-filter-row">
        <div className="catalog-search-pill">
          <SearchIcon className="icon-18" />
          <input
            type="search"
            className="catalog-search-input"
            placeholder="Cari nama motif, asal daerah, atau makna..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Cari desain di My Studio"
          />
        </div>

        <label className="studio-select-pill">
          <select
            className="catalog-select"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            aria-label="Filter kategori"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="catalog-select-chevron" />
        </label>

        <label className="studio-select-pill studio-select-pill--sort">
          <select
            className="catalog-select"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            aria-label="Urutkan desain"
          >
            <option value="Terbaru">Terbaru</option>
            <option value="Terlama">Terlama</option>
          </select>
          <ChevronDownIcon className="catalog-select-chevron" />
        </label>
      </div>

      <div className="catalog-cards-grid">
        {sortedItems.map((item) => {
          const isFav = favoriteIds.includes(item.id);
          return (
            <article key={item.id} className="catalog-card">
              <div className="catalog-card-media">
                <img src={item.image} alt={item.title} className="catalog-card-img" />
                {activeTab === 'history' ? (
                  <span className="catalog-card-action catalog-card-action--static">
                    <HistoryIcon className="icon-18" />
                  </span>
                ) : (
                  <button
                    type="button"
                    className={`catalog-card-action ${isFav ? 'catalog-card-action--fav' : ''}`}
                    aria-label={`Favoritkan ${item.title}`}
                    aria-pressed={isFav}
                    onClick={() => toggleFavorite(item.id)}
                  >
                    <HeartIcon className="icon-18" />
                  </button>
                )}
              </div>
              <div className="catalog-card-body">
                <div className="catalog-card-row">
                  <h2 className="catalog-card-title">{item.title}</h2>
                  <ChevronRightIcon className="catalog-card-arrow" />
                </div>
                <p className="catalog-card-meta">
                  <CalendarIcon className="icon-16" />
                  <span>{item.dateLabel}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <nav className="pagination-bar" aria-label="Halaman studio">
        <button
          type="button"
          className="pagination-arrow-btn"
          aria-label="Halaman sebelumnya"
          onClick={() => setActivePage((p) => Math.max(1, p - 1))}
        >
          <ChevronLeftIcon className="icon-14" />
        </button>
        {[1, 2, 3].map((page) => (
          <button
            key={page}
            type="button"
            className={`pagination-num-btn ${activePage === page ? 'pagination-num-btn--active' : ''}`}
            aria-current={activePage === page ? 'page' : undefined}
            onClick={() => setActivePage(page)}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          className="pagination-arrow-btn"
          aria-label="Halaman berikutnya"
          onClick={() => setActivePage((p) => Math.min(3, p + 1))}
        >
          <ChevronRightIcon className="icon-14" />
        </button>
      </nav>
    </div>
  );
}
