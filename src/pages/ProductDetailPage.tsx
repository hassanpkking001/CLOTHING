import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, Ruler, ShieldCheck, Truck, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { navigate, addToCart } = useStore();
  const product = useMemo(() => PRODUCTS.find((p) => p.slug === slug), [slug]);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'care' | 'shipping'>('specs');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setSelectedColor(product.colorways[0]?.name || 'Obsidian');
      setQuantity(1);
      setActiveTab('specs');
    }
  }, [product]);

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold text-[#F4F4F5]">
          Garment Not Found
        </h1>
        <p className="mt-3 text-sm text-[#A1A1AA]">
          This piece may have moved or sold out from our current capsule.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', category: 'All' })}
          className="mt-8 rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966]"
        >
          Return to Shop
        </button>
      </main>
    );
  }

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToBag = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleInstantCheckout = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate({ page: 'checkout' });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#A1A1AA]">
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', category: 'All' })}
          className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-[#E8C966] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Shop</span>
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', category: product.category })}
          className="hover:text-[#F4F4F5] transition-colors"
        >
          {product.category}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#F4F4F5] truncate">{product.name}</span>
      </nav>

      {/* Main 2-Column Split: Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Sticky Product Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114]">
            <SmartImage
              src={product.image}
              alt={`${product.name} — ${selectedColor}`}
              focusClass={product.imageFocus || 'object-center'}
            />
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-md border border-white/[0.08] bg-[#111114] px-3 py-2.5">
              <p className="font-mono text-xs text-[#D4AF37]">{product.weightGsm}</p>
              <p className="mt-0.5 text-[11px] text-[#A1A1AA]">Cloth Density</p>
            </div>
            <div className="rounded-md border border-white/[0.08] bg-[#111114] px-3 py-2.5">
              <p className="font-mono text-xs text-[#F4F4F5]">{product.fit}</p>
              <p className="mt-0.5 text-[11px] text-[#A1A1AA]">Silhouette</p>
            </div>
            <div className="rounded-md border border-white/[0.08] bg-[#111114] px-3 py-2.5">
              <p className="font-mono text-xs text-[#F4F4F5]">{product.sku}</p>
              <p className="mt-0.5 text-[11px] text-[#A1A1AA]">Atelier Code</p>
            </div>
          </div>
        </div>

        {/* Right: Sticky Purchase Module */}
        <div className="lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.fabric}</span>
            <span aria-hidden="true">·</span>
            <span className={product.availability === 'Limited Run' ? 'text-[#D4AF37]' : 'text-emerald-400'}>
              {product.availability}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F5] [text-wrap:balance]">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-mono text-2xl font-medium text-[#D4AF37] tabular-nums">
              ${product.price.toLocaleString()}
            </span>
            {product.compareAtPrice && (
              <span className="font-mono text-sm text-[#71717A] line-through tabular-nums">
                ${product.compareAtPrice.toLocaleString()}
              </span>
            )}
            <span className="text-xs text-[#A1A1AA]">Duties &amp; garment bag included</span>
          </div>

          <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
            {product.description}
          </p>

          {/* Colorway Selection */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#A1A1AA]">
                Finish: <strong className="text-[#F4F4F5]">{selectedColor}</strong>
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colorways.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2.5 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#F4F4F5]'
                        : 'border-white/10 bg-[#09090B] text-[#A1A1AA] hover:border-white/30'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/25"
                      style={{ backgroundColor: c.hex }}
                      aria-hidden="true"
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#A1A1AA]">
                Select Size: <strong className="text-[#F4F4F5]">{selectedSize}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:text-[#E8C966] underline underline-offset-4"
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Size &amp; Fit Guide</span>
              </button>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 rounded-md border font-mono text-xs font-medium transition-colors tabular-nums ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#09090B] font-semibold'
                        : 'border-white/10 bg-[#09090B] text-[#D4D4D8] hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Buy Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <div className="inline-flex h-12 items-center justify-between rounded-md border border-white/15 bg-[#09090B] px-2 sm:w-32">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-9 w-9 items-center justify-center text-[#A1A1AA] hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-mono text-sm tabular-nums text-[#F4F4F5]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="flex h-9 w-9 items-center justify-center text-[#A1A1AA] hover:text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 h-12 rounded-md bg-[#D4AF37] px-6 text-sm font-semibold tracking-wide text-[#09090B] hover:bg-[#E8C966] transition-colors whitespace-nowrap"
            >
              Add to Bag — ${(product.price * quantity).toLocaleString()}
            </button>
          </div>

          <button
            type="button"
            onClick={handleInstantCheckout}
            className="mt-3 w-full h-11 rounded-md border border-white/15 bg-[#09090B] text-sm font-medium text-[#F4F4F5] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors"
          >
            Instant Checkout
          </button>

          {/* Trust & Dispatch Indicators */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/[0.08] pt-5 text-xs text-[#A1A1AA] sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>Dispatches within 24 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>21-day returns &amp; $60 tailoring credit</span>
            </div>
          </div>

          {/* Technical Tabs: Specs, Care, Shipping */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <div className="flex gap-6 border-b border-white/[0.08]">
              {(
                [
                  { id: 'specs', label: 'Specifications' },
                  { id: 'care', label: 'Fabric & Care' },
                  { id: 'shipping', label: 'Delivery & Fit' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-xs font-medium tracking-wide transition-colors border-b-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#D4AF37] text-[#D4AF37]'
                      : 'border-transparent text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="pt-4">
              {activeTab === 'specs' && (
                <dl className="divide-y divide-white/[0.06] text-sm">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#A1A1AA]">{spec.label}</dt>
                      <dd className="text-right font-medium text-[#F4F4F5]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {activeTab === 'care' && (
                <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
                  {product.care.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'shipping' && (
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  Complimentary express courier delivery on orders over $500 (2–4 business days). Suits and pant coats arrive pressed inside a KASH CLOTHES structured travel garment bag with cedar hanger.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Collection Row */}
      <section className="mt-20 border-t border-white/[0.08] pt-14">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
              Complete the Silhouette
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F4F5]">
              Complementary Pieces
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', category: 'All' })}
            className="text-xs font-medium text-[#D4AF37] hover:text-[#E8C966] underline underline-offset-4"
          >
            View All
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Size & Fit Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="KASH CLOTHES Size and Fit Guide"
        >
          <div className="w-full max-w-xl rounded-lg border border-white/15 bg-[#111114] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h2 className="font-display text-2xl font-semibold text-[#F4F4F5]">
                Size &amp; Measurement Guide
              </h2>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="flex h-9 w-9 items-center justify-center rounded-md text-[#A1A1AA] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-[#D4AF37]">
                    <th className="py-2.5 pr-4 font-medium">Size</th>
                    <th className="py-2.5 pr-4 font-medium">Chest (in)</th>
                    <th className="py-2.5 pr-4 font-medium">Waist (in)</th>
                    <th className="py-2.5 font-medium">Shoulder (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] font-mono tabular-nums text-[#D4D4D8]">
                  <tr>
                    <td className="py-2.5 pr-4">38R / 30</td>
                    <td className="py-2.5 pr-4">38&quot;</td>
                    <td className="py-2.5 pr-4">30&quot;</td>
                    <td className="py-2.5">44.5 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">40R / 32</td>
                    <td className="py-2.5 pr-4">40&quot;</td>
                    <td className="py-2.5 pr-4">32&quot;</td>
                    <td className="py-2.5">46.0 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">42R / 34</td>
                    <td className="py-2.5 pr-4">42&quot;</td>
                    <td className="py-2.5 pr-4">34&quot;</td>
                    <td className="py-2.5">47.5 cm</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">44R / 36</td>
                    <td className="py-2.5 pr-4">44&quot;</td>
                    <td className="py-2.5 pr-4">36&quot;</td>
                    <td className="py-2.5">49.0 cm</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#A1A1AA]">
              Baggy Pants carry a generous thigh and 26cm leg opening while remaining true to waist. Unsure between two jacket sizes? Choose the larger size for layering and redeem your complimentary $60 alteration credit.
            </p>
          </div>
        </div>
      )}
    </main>
  );
};
