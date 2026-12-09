import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS, FAQItem } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export const FAQPage: React.FC = () => {
  const { navigate } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<FAQItem['category'] | 'All'>('All');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id || null);

  const categories: (FAQItem['category'] | 'All')[] = [
    'All',
    'Sizing & Fit',
    'Orders & Shipping',
    'Fabrics & Care',
    'Returns & Alterations',
  ];

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (q) {
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, search]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-white/[0.08] pb-8">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
          Client Information
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F4F5]">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
          Answers regarding sizing across our suits, pant coats, and baggy pants, express shipping, and returns.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-8 space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions (e.g. baggy pants, alterations, shipping)..."
            aria-label="Search frequently asked questions"
            className="w-full rounded-md border border-white/10 bg-[#111114] py-3 pl-10 pr-4 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#09090B] font-semibold'
                    : 'border-white/10 bg-[#111114] text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion List */}
      <div className="mt-8 divide-y divide-white/[0.08] rounded-lg border border-white/[0.08] bg-[#111114]">
        {filteredFaqs.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#A1A1AA]">
            No questions matched your search.{' '}
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              className="text-[#D4AF37] underline"
            >
              Reset
            </button>
          </div>
        ) : (
          filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-6 py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <div>
                    <span className="block text-xs text-[#D4AF37]">{item.category}</span>
                    <span className="mt-1 block font-display text-xl font-medium text-[#F4F4F5]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`mt-2 h-5 w-5 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#D4AF37]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Concierge Fallback */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-xl font-semibold text-[#F4F4F5]">
            Need specific garment measurements?
          </p>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Our tailoring team replies within 2 business hours.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'contact' })}
          className="rounded-md bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors whitespace-nowrap shrink-0"
        >
          Contact Concierge
        </button>
      </div>
    </main>
  );
};
