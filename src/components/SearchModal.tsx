import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCategory } from '../types';
import { SmartImage } from './SmartImage';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const categories: ProductCategory[] = ['Suits', 'Pant Coats', 'Baggy Pants'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate({ page: 'shop', category: 'All', query: query.trim() || undefined });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-16 sm:pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search KASH CLOTHES catalog"
    >
      <div
        className="fixed inset-0"
        onClick={() => setIsSearchOpen(false)}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-lg border border-white/15 bg-[#111114] shadow-2xl">
        <form onSubmit={handleSubmit} className="flex items-center border-b border-white/10 px-4">
          <Search className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search suits, pant coats, baggy pants, Super 150s wool..."
            aria-label="Search garments"
            className="w-full bg-transparent px-4 py-4 text-sm sm:text-base text-[#F4F4F5] placeholder-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#A1A1AA] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        {/* Quick Category Filters */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.06] bg-[#0D0D10] px-5 py-3">
          <span className="text-xs text-[#71717A] mr-2">Departments:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setIsSearchOpen(false);
                navigate({ page: 'shop', category: cat });
              }}
              className="rounded-md border border-white/10 bg-[#17171B] px-3 py-1 text-xs font-medium text-[#D4D4D8] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-4">
          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-[#A1A1AA]">
                No pieces matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 text-xs font-medium text-[#D4AF37] underline"
              >
                Reset search
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate({ page: 'product', slug: product.slug });
                    }}
                    className="flex w-full items-center gap-4 rounded-md px-3 py-3 text-left hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="h-16 w-12 shrink-0 overflow-hidden rounded-sm border border-white/10 bg-[#09090B]">
                      <SmartImage src={product.image} alt={product.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg font-medium text-[#F4F4F5] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#A1A1AA] truncate">
                        {product.category} · {product.fabric}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-sm font-medium text-[#D4AF37] tabular-nums">
                        ${product.price.toLocaleString()}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#71717A]" aria-hidden="true" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
