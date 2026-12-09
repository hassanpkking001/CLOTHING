import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addToCart } = useStore();

  const handleOpenProduct = () => {
    navigate({ page: 'product', slug: product.slug });
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.sizes[1] || product.sizes[0];
    const defaultColor = product.colorways[0]?.name || 'Obsidian';
    addToCart(product, defaultSize, defaultColor, 1);
  };

  return (
    <article
      className="group flex flex-col rounded-lg border border-white/[0.08] bg-[#111114] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/40"
    >
      {/* Media frame (~70% visual presence) */}
      <div
        onClick={handleOpenProduct}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenProduct();
          }
        }}
        aria-label={`View ${product.name}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D0D10] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <SmartImage
          src={product.image}
          alt={product.name}
          focusClass={product.imageFocus || 'object-center'}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
        />

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-wider text-[#D4D4D8] bg-[#09090B]/80 backdrop-blur-sm px-2.5 py-1 rounded-sm border border-white/10">
            {product.sku}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="rounded-sm bg-[#D4AF37] px-3 py-1.5 text-xs font-semibold text-[#09090B] opacity-95 hover:bg-[#E8C966] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C966]"
          >
            Quick Add
          </button>
        </div>
      </div>

      {/* Product Metadata & CTA */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Clean unboxed inline metadata with typographic separator */}
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className={product.availability === 'Limited Run' ? 'text-[#D4AF37]' : 'text-[#A1A1AA]'}>
              {product.availability}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-semibold tracking-wide text-[#F4F4F5] group-hover:text-[#E8C966] transition-colors">
            <a
              href={`#/product/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                handleOpenProduct();
              }}
              className="focus-visible:outline-none focus-visible:underline"
            >
              {product.name}
            </a>
          </h3>

          <p className="mt-1.5 text-sm text-[#A1A1AA] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-base font-medium text-[#F4F4F5] tabular-nums">
              ${product.price.toLocaleString()}
            </span>
            {product.compareAtPrice && (
              <span className="font-mono text-xs text-[#71717A] line-through tabular-nums">
                ${product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleOpenProduct}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#D4AF37] hover:text-[#E8C966] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
          >
            <span>Inspect Piece</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
