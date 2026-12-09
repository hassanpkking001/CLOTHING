import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-10">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
          The House of KASH
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl font-semibold text-[#F4F4F5] [text-wrap:balance]">
          Tailored Structure for the Modern Nocturnal Silhouette
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          Founded on a singular thesis: men&apos;s formalwear should carry the sharp architectural authority of Savile Row while moving with the effortless fluidity of contemporary wide-cut tailoring.
        </p>
      </div>

      {/* Editorial Split */}
      <section className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114] min-h-[340px]">
          <SmartImage
            src={HERO_CAMPAIGN_IMAGE}
            alt="KASH CLOTHES midnight tailoring inside architectural atelier"
            focusClass="object-[50%_20%]"
            className="lg:h-full"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center rounded-lg border border-white/[0.08] bg-[#111114] p-8 sm:p-10">
          <h2 className="font-display text-3xl font-semibold text-[#F4F4F5]">
            Obsidian Cloth &amp; Brushed Gold Discipline
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
            We intentionally restrict our palette to deep obsidian, slate charcoal, and calibrated accents of brushed brass and champagne gold. By removing loud seasonal prints, every millimeter of craftsmanship—canvas roll, lapel pick-stitching, and trouser pleat recovery—commands full focus.
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Each garment pattern is graded digitally with micro-tolerance posture adjustments before our master cutters shear Super 150s Italian merino wool and nano-finished gabardine.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
            <div>
              <p className="font-mono text-xl font-medium text-[#D4AF37] tabular-nums">16 µm</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Super 150s fiber fineness</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium text-[#D4AF37] tabular-nums">3 Cities</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">London · NYC · Dubai</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium text-[#D4AF37] tabular-nums">100%</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">Bemberg Cupro lining</p>
            </div>
          </div>
        </div>
      </section>

      {/* Three Craft Pillars */}
      <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-7">
          <p className="font-mono text-xs text-[#D4AF37]">01. Material Sourcing</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F4F5]">
            Mill-Direct Wool &amp; Gabardine
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            Our suiting cloths are woven in family-owned mills in Biella, Italy and Huddersfield, England using high-twist yarns engineered to shed travel creases overnight.
          </p>
        </div>

        <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-7">
          <p className="font-mono text-xs text-[#D4AF37]">02. Pattern Engineering</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F4F5]">
            Precision Silhouette Calibration
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            Whether sculpting a 6x2 double-breasted pant coat or calculating the deep forward pleats of our wide-leg baggy pants, proportion is treated as structural architecture.
          </p>
        </div>

        <div className="rounded-lg border border-white/[0.08] bg-[#111114] p-7">
          <p className="font-mono text-xs text-[#D4AF37]">03. Hardware &amp; Finish</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F4F5]">
            Brushed Brass &amp; Natural Horn
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            Every button, side-tab adjuster, and concealed security zipper is custom-machined in matte smoked horn or 18k-gold-plated solid brass for enduring weight.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#D4AF37]/25 bg-[#111114] p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F5]">
            Experience the Current Capsule
          </h2>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">
            Browse ready-to-wear suits, pant coats, and wide-leg baggy trousers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', category: 'All' })}
          className="inline-flex items-center gap-2 rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Shop Collection</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
};
