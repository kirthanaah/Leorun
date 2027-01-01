import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { ClubId, Product, ProductCategory } from '../types';
import { BootArtwork } from './BootArtwork';
import { JerseyArtwork } from './JerseyArtwork';

interface CatalogSectionProps {
  products: Product[];
  selectedClub: ClubId | 'all';
  onClubChange: (club: ClubId | 'all') => void;
  selectedCategory: ProductCategory | 'all';
  onCategoryChange: (cat: ProductCategory | 'all') => void;
  onSelectProduct: (product: Product) => void;
}

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const CLUB_OPTIONS: { id: ClubId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Clubs' },
  { id: 'argentina', label: 'Argentina' },
  { id: 'barcelona', label: 'Barcelona' },
  { id: 'inter-miami', label: 'Inter Miami' },
];

const CATEGORY_OPTIONS: { id: ProductCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'jersey', label: 'Jerseys' },
  { id: 'boots', label: 'Boots' },
];

const SEASON_ORDER: Record<string, number> = {
  '2026/27': 6,
  '2025/26': 5,
  '2024/25': 4,
  '2023/24': 3,
  '2022/23': 2,
  Heritage: 1,
};

function buildPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  if (current > 3) pages.push('ellipsis');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  selectedClub,
  onClubChange,
  selectedCategory,
  onCategoryChange,
  onSelectProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLine, setSelectedLine] = useState<string>('all');
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [pageSize, setPageSize] = useState<number>(24);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Available counts per club
  const clubCounts = useMemo(() => {
    const counts: Record<ClubId | 'all', number> = {
      all: products.length,
      argentina: 0,
      barcelona: 0,
      'inter-miami': 0,
    };
    for (const p of products) {
      counts[p.club] += 1;
    }
    return counts;
  }, [products]);

  const availableLines = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) continue;
      set.add(p.line);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [products, selectedCategory]);

  const availableSeasons = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) set.add(p.season);
    return Array.from(set).sort((a, b) => (SEASON_ORDER[b] ?? 0) - (SEASON_ORDER[a] ?? 0));
  }, [products]);

  // Reset line filter when switching category if incompatible
  useEffect(() => {
    if (selectedLine !== 'all' && !availableLines.includes(selectedLine)) {
      setSelectedLine('all');
    }
  }, [selectedCategory, selectedLine, availableLines]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      if (selectedClub !== 'all' && item.club !== selectedClub) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedLine !== 'all' && item.line !== selectedLine) return false;
      if (selectedSeason !== 'all' && item.season !== selectedSeason) return false;
      if (query) {
        const hay = `${item.name} ${item.sku} ${item.clubLabel} ${item.categoryLabel} ${item.line} ${item.season} ${item.subtitle}`.toLowerCase();
        return hay.includes(query);
      }
      return true;
    });

    if (sortMode === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortMode === 'newest') {
      return [...list].sort((a, b) => (SEASON_ORDER[b.season] ?? 0) - (SEASON_ORDER[a.season] ?? 0));
    }
    return list;
  }, [products, selectedClub, selectedCategory, selectedLine, selectedSeason, searchQuery, sortMode]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedClub, selectedCategory, selectedLine, selectedSeason, searchQuery, sortMode, pageSize]);

  const visibleProducts = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, safePage, pageSize]);

  const startIndex = filteredProducts.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIndex = Math.min(filteredProducts.length, safePage * pageSize);

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReset = () => {
    onClubChange('all');
    onCategoryChange('all');
    setSelectedLine('all');
    setSelectedSeason('all');
    setSearchQuery('');
    setSortMode('featured');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    selectedClub !== 'all' ||
    selectedCategory !== 'all' ||
    selectedLine !== 'all' ||
    selectedSeason !== 'all' ||
    searchQuery.trim().length > 0;

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F1D17]">
            Collection Catalog
          </h2>
          <p className="mt-1.5 text-sm text-[#4E5D56] tabular-nums">
            Showing {startIndex}–{endIndex} of {filteredProducts.length} pieces <span aria-hidden="true">·</span> Free shipping over $180
          </p>
        </div>

        {/* Category segmented control */}
        <div
          className="inline-flex items-center gap-1 p-1 bg-[#E5EBE7] rounded-md self-start md:self-auto"
          role="group"
          aria-label="Filter by product type"
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onCategoryChange(opt.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === opt.id
                  ? 'bg-[#14533C] text-white shadow-xs'
                  : 'text-[#3F5149] hover:text-[#0F1D17]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Club tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D6DCD7]">
        <div className="flex flex-wrap items-center gap-6" role="tablist" aria-label="Filter by club">
          {CLUB_OPTIONS.map((opt) => {
            const active = selectedClub === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onClubChange(opt.id)}
                className={`text-sm font-medium pb-2 -mb-[17px] border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'text-[#14533C] border-[#14533C]'
                    : 'text-[#4E5D56] border-transparent hover:text-[#0F1D17]'
                }`}
              >
                {opt.label} <span className="text-xs opacity-70">({clubCounts[opt.id]})</span>
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-[#14533C] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Secondary filter toolbar: Search, Line/Surface, Season, Sort */}
      <div className="py-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
        <div className="relative lg:col-span-5">
          <Search className="w-4 h-4 text-[#4E5D56] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by club, edition, surface, or SKU..."
            aria-label="Search catalog"
            className="w-full pl-9 pr-8 py-2.5 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] placeholder:text-[#7A8881] focus:outline-none focus:border-[#14533C] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4E5D56] hover:text-[#0F1D17] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <select
          value={selectedLine}
          onChange={(e) => setSelectedLine(e.target.value)}
          aria-label="Filter by edition or boot surface"
          className="lg:col-span-3 px-3 py-2.5 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] focus:outline-none focus:border-[#14533C] cursor-pointer"
        >
          <option value="all">All Editions &amp; Surfaces</option>
          {availableLines.map((line) => (
            <option key={line} value={line}>
              {line}
            </option>
          ))}
        </select>

        <select
          value={selectedSeason}
          onChange={(e) => setSelectedSeason(e.target.value)}
          aria-label="Filter by season"
          className="lg:col-span-2 px-3 py-2.5 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] focus:outline-none focus:border-[#14533C] cursor-pointer"
        >
          <option value="all">All Seasons</option>
          {availableSeasons.map((season) => (
            <option key={season} value={season}>
              {season}
            </option>
          ))}
        </select>

        <label className="relative lg:col-span-2 inline-flex items-center">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#4E5D56] absolute left-3 pointer-events-none" />
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            aria-label="Sort products"
            className="w-full pl-8 pr-4 py-2.5 text-sm bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] focus:outline-none focus:border-[#14533C] cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low–High</option>
            <option value="price-desc">Price: High–Low</option>
            <option value="newest">Newest Season</option>
          </select>
        </label>
      </div>

      {/* Product Grid */}
      {visibleProducts.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-lg border border-[#D6DCD7]">
          <p className="font-serif text-2xl font-medium text-[#0F1D17]">No matching pieces found</p>
          <p className="mt-2 text-sm text-[#4E5D56]">
            Try clearing your search term or adjusting the club, edition, or season filters.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 px-5 py-2.5 text-xs font-medium bg-[#14533C] text-white rounded-md hover:bg-[#0E3D2C] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {visibleProducts.map((product) => {
            const hasPhoto = Boolean(product.image) && !brokenImages[product.id];
            return (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer flex flex-col transition-transform duration-200 ease-atelier hover:-translate-y-0.5"
              >
                {/* Uniform 4:3 studio image container */}
                <div className="aspect-[4/3] w-full bg-[#EAECE9] rounded-lg overflow-hidden relative border border-[#DFE4E0]">
                  {hasPhoto ? (
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [product.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 ease-atelier group-hover:scale-[1.03]"
                    />
                  ) : product.category === 'boots' && product.bootVisual ? (
                    <BootArtwork
                      boot={product.bootVisual}
                      label={product.name}
                      className="transition-transform duration-300 ease-atelier group-hover:scale-[1.03]"
                    />
                  ) : (
                    <JerseyArtwork
                      club={product.club}
                      edition={product.edition ?? 'home'}
                      view="front"
                      customVisual={product.kitVisual}
                      className="transition-transform duration-300 ease-atelier group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                {/* Unboxed metadata + aligned price baseline */}
                <div className="pt-4 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4E5D56]">
                    <span className="truncate">
                      {product.clubLabel} <span aria-hidden="true">·</span> {product.categoryLabel}{' '}
                      <span aria-hidden="true">·</span> <span className="tabular-nums">{product.sku}</span>
                    </span>
                    <span className="shrink-0">{product.availability}</span>
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-4">
                    <h3 className="text-[15px] font-semibold text-[#0F1D17] group-hover:text-[#14533C] transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-[15px] font-semibold text-[#14533C] tabular-nums shrink-0">
                      ${product.price}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-[#4E5D56] line-clamp-1">{product.subtitle}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {filteredProducts.length > 0 && (
        <div className="mt-14 pt-6 border-t border-[#D6DCD7] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#4E5D56] tabular-nums">
            <span>
              Page {safePage} of {totalPages}
            </span>
            <span aria-hidden="true">·</span>
            <label className="inline-flex items-center gap-1.5">
              <span>Per page</span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="px-2 py-1 bg-white border border-[#D6DCD7] rounded-sm text-[#0F1D17] cursor-pointer focus:outline-none focus:border-[#14533C]"
              >
                <option value={24}>24</option>
                <option value={48}>48</option>
              </select>
            </label>
          </div>

          <nav className="flex items-center gap-1.5" aria-label="Catalog pagination">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] hover:border-[#14533C] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>

            {buildPageNumbers(safePage, totalPages).map((entry, idx) =>
              entry === 'ellipsis' ? (
                <span key={`el-${idx}`} className="px-2 text-xs text-[#4E5D56]">
                  …
                </span>
              ) : (
                <button
                  key={entry}
                  type="button"
                  onClick={() => handlePageChange(entry)}
                  aria-current={entry === safePage ? 'page' : undefined}
                  className={`min-w-[2rem] px-2.5 py-1.5 text-xs font-medium rounded-md tabular-nums transition-colors cursor-pointer ${
                    entry === safePage
                      ? 'bg-[#14533C] text-white'
                      : 'bg-white border border-[#D6DCD7] text-[#0F1D17] hover:border-[#14533C]'
                  }`}
                >
                  {entry}
                </button>
              )
            )}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white border border-[#D6DCD7] rounded-md text-[#0F1D17] hover:border-[#14533C] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>
      )}
    </section>
  );
};
