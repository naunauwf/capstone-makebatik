import { useState } from 'react';
import { MOTIF_COLLECTION_ITEMS } from '../data/batikCatalog';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FilterFunnelIcon,
  HeartIcon,
  LayersIcon,
  PinIcon,
  SearchIcon,
} from '../components/Icons';

export function MotifInfoPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState('Semua Daerah');
  const [selectedCategory, setSelectedCategory] = useState('Semua Katagori');
  const [activePage, setActivePage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const origins = [
    'Semua Daerah',
    ...Array.from(new Set(MOTIF_COLLECTION_ITEMS.map((item) => item.origin))),
  ];
  const categories = [
    'Semua Katagori',
    ...Array.from(new Set(MOTIF_COLLECTION_ITEMS.map((item) => item.category))),
  ];

  const filteredItems = MOTIF_COLLECTION_ITEMS.filter((item) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOrigin =
      selectedOrigin === 'Semua Daerah' || item.origin === selectedOrigin;
    const matchesCategory =
      selectedCategory === 'Semua Katagori' || item.category === selectedCategory;
    return matchesSearch && matchesOrigin && matchesCategory;
  });

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="catalog-page-stack">
      <div className="catalog-filter-bar">
        <div className="catalog-search-pill">
          <SearchIcon className="icon-18" />
          <input
            type="search"
            className="catalog-search-input"
            placeholder="Cari nama motif, asal daerah, atau makna..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Cari nama motif, asal daerah, atau makna"
          />
        </div>

        <label className="catalog-select-pill">
          <PinIcon className="icon-18" />
          <select
            className="catalog-select"
            value={selectedOrigin}
            onChange={(event) => setSelectedOrigin(event.target.value)}
            aria-label="Filter daerah"
          >
            {origins.map((origin) => (
              <option key={origin} value={origin}>
                {origin}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="catalog-select-chevron" />
        </label>

        <label className="catalog-select-pill">
          <LayersIcon className="icon-18" />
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

        <button
          type="button"
          className="catalog-filter-btn"
          aria-label="Reset filter"
          onClick={() => {
            setSearchQuery('');
            setSelectedOrigin('Semua Daerah');
            setSelectedCategory('Semua Katagori');
          }}
        >
          <FilterFunnelIcon className="icon-20" />
        </button>
      </div>

      <div className="catalog-cards-grid">
        {filteredItems.map((item) => {
          const isFav = favoriteIds.includes(item.id);
          return (
            <article key={item.id} className="catalog-card">
              <div className="catalog-card-media">
                <img src={item.image} alt={item.title} className="catalog-card-img" />
                <button
                  type="button"
                  className={`catalog-card-action ${isFav ? 'catalog-card-action--fav' : ''}`}
                  aria-label={`Favoritkan ${item.title}`}
                  aria-pressed={isFav}
                  onClick={() => toggleFavorite(item.id)}
                >
                  <HeartIcon className="icon-18" />
                </button>
              </div>
              <div className="catalog-card-body">
                <div className="catalog-card-row">
                  <h2 className="catalog-card-title">{item.title}</h2>
                  <ChevronRightIcon className="catalog-card-arrow" />
                </div>
                <p className="catalog-card-meta">
                  <PinIcon className="icon-16" />
                  <span>{item.origin}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <nav className="pagination-bar" aria-label="Halaman katalog">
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
