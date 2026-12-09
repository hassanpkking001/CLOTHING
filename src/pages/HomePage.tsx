import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE, PRODUCTS } from '../data/catalog';
import { ProductCategory } from '../types';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export const HomePage: React.FC = () => {
  const { navigate } = useStore();
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>('All');

  const categories: (ProductCategory | 'All')[] = ['All', 'Suits', 'Pant Coats', 'Baggy Pants'];

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main>
      {/* 1. Storefront Editorial Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090B]">
        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[540px] lg:min-h-[620px]">
            {/* Left Copy Column */}
            <div className="relative z-10 flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:px-8 lg:py-20">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
                Autumn · Winter Collection
              </p>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-[#F4F4F5] [text-wrap:balance]">
                Architectural Menswear in Midnight &amp; Gold
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                Precision-cut three-piece suits, structured double-breasted pant coats, and fluid wide-pleat baggy trousers engineered from Italian Super 150s wool and brushed brass hardware.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', category: 'All' })}
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#09090B] hover:bg-[#E8C966] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C966]"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate({ page: 'services' })}
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#111114] px-6 py-3.5 text-sm font-medium text-[#F4F4F5] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <span>Private Tailoring</span>
                </button>
              </div>
            </div>

            {/* Right Campaign Visual */}
            <div className="relative min-h-[340px] lg:col-span-6 lg:h-auto">
              <SmartImage
                src={HERO_CAMPAIGN_IMAGE}
                alt="Man wearing a bespoke midnight-black KASH CLOTHES peak-lapel suit in an architectural concrete studio"
                focusClass="object-[50%_20%]"
                className="lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/30 to-transparent lg:via-[#09090B]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent lg:hidden"
              />
            </div>
          </div>

          {/* 4-Column Structural Standards Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08] bg-[#0D0D10]">
            <div className="flex items-start gap-3.5 border-b sm:border-b-0 sm:border-r border-white/[0.08] px-6 py-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#F4F4F5]">Super 150s Wool</p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">Milled in Biella &amp; Yorkshire</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 border-b lg:border-b-0 lg:border-r border-white/[0.08] px-6 py-5">
              <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#F4F4F5]">$60 Alteration Credit</p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">Included with every suit order</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 border-b sm:border-b-0 sm:border-r border-white/[0.08] px-6 py-5">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#F4F4F5]">Free Insured Shipping</p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">Complimentary above $500</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 px-6 py-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#F4F4F5]">Secure Card &amp; COD</p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">21-day effortless returns</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Collection Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
              Curated Wardrobe
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5]">
              Signature Menswear Releases
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter collection by department"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#111114] p-1"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', category: activeCategory })}
            className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/40 bg-[#111114] px-6 py-3 text-sm font-medium text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#09090B] transition-colors"
          >
            <span>Open Full Catalog &amp; Filters</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 3. Craftsmanship & Atelier Proof */}
      <section className="border-t border-white/[0.08] bg-[#0D0D10]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114] min-h-[360px]">
              <SmartImage
                src="/src/assets/images/suit_sovereign_black_1796822336097.jpg"
                alt="Close-up tailoring detail of KASH CLOTHES black suit with gold lapel piping"
                className="lg:h-full"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center rounded-lg border border-white/[0.08] bg-[#111114] p-8 sm:p-12">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
                The KASH Standard
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5] [text-wrap:balance]">
                Engineered Drape Meets Savile Row Architecture
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                Every KASH CLOTHES garment begins with digital 3D silhouette calibration before hand-basted horsehair canvassing is set in place. Whether stepping into a boardroom pant coat or wide-pleated evening trousers, our proportions hold a razor-clean line across 14 hours of wear.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/[0.08] pt-8">
                <div>
                  <p className="font-mono text-2xl font-medium text-[#D4AF37] tabular-nums">
                    18.5 hrs
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Hand finishing per 3-piece suit
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium text-[#D4AF37] tabular-nums">
                    270–310 GSM
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Four-season merino wool density
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium text-[#D4AF37] tabular-nums">
                    48 hrs
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Express tailoring turnaround
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'about' })}
                  className="rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#D4AF37] transition-colors"
                >
                  Read Our Story
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'services' })}
                  className="rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F4F4F5] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors"
                >
                  Book a Private Fitting
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
