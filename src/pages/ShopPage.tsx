import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { FitProfile, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialCategory?: ProductCategory | 'All';
  initialQuery?: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory = 'All',
  initialQuery = '',
}) => {
  const [category, setCategory] = useState<ProductCategory | 'All'>(initialCategory);
  const [fit, setFit] = useState<FitProfile | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const categories: (ProductCategory | 'All')[] = ['All', 'Suits', 'Pant Coats', 'Baggy Pants'];
  const fits: (FitProfile | 'All')[] = ['All', 'Tailored', 'Structured', 'Relaxed Wide'];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (fit !== 'All' && p.fit !== fit) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.fabric} ${p.sku} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, fit, searchQuery, sortBy]);

  const resetFilters = () => {
    setCategory('All');
    setFit('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header */}
      <div className="border-b border-white/[0.08] pb-8">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
          KASH CLOTHES Storefront
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F4F4F5]">
              {category === 'All' ? 'Menswear Collection' : category}
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
              Explore precision-tailored men&apos;s suits, architectural pant coats, and wide-pleated baggy pants ready for express insured dispatch.
            </p>
          </div>
          <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} pieces
          </p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="mt-8 space-y-4 rounded-lg border border-white/[0.08] bg-[#111114] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="inline-flex flex-wrap items-center gap-1 rounded-md border border-white/[0.08] bg-[#09090B] p-1"
          >
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D4AF37] text-[#09090B] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fabric, SKU, style..."
                aria-label="Filter collection by keyword"
                className="w-full rounded-md border border-white/10 bg-[#09090B] py-2 pl-9 pr-8 text-xs sm:text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="rounded-md border border-white/10 bg-[#09090B] px-3 py-2 text-xs sm:text-sm text-[#F4F4F5] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Fit Profile Filter */}
        <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
          <span className="text-xs text-[#71717A] mr-2">Silhouette Fit:</span>
          {fits.map((f) => {
            const active = fit === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFit(f)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                    : 'border-white/10 bg-[#09090B] text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {f === 'All' ? 'All Silhouettes' : f}
              </button>
            );
          })}

          {(category !== 'All' || fit !== 'All' || searchQuery !== '' || sortBy !== 'featured') && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-medium text-[#D4AF37] hover:text-[#E8C966] underline underline-offset-4"
            >
              Reset All
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-14 rounded-lg border border-white/[0.08] bg-[#111114] px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
            No garments match your selection
          </h2>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Try clearing your search keyword or switching to all silhouettes.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-md bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};
