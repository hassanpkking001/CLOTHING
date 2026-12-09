import React, { useState } from 'react';
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    discountAmount,
    promoCode,
    applyPromoCode,
    clearPromoCode,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  if (!isCartOpen) return null;

  const freeShippingThreshold = 500;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const estimatedTotal = Math.max(0, cartSubtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate({ page: 'checkout' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="flex-1"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />
      <aside className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0D0D10] text-[#F4F4F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-wide text-[#F4F4F5]">
              Shopping Bag
            </h2>
            <p className="text-xs text-[#A1A1AA] tabular-nums">
              {cartCount} {cartCount === 1 ? 'garment' : 'garments'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] hover:border-[#D4AF37]/50 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Complimentary Insured Shipping Meter */}
        <div className="border-b border-white/[0.06] bg-[#111114] px-6 py-3.5">
          <div className="flex items-center justify-between text-xs text-[#D4D4D8]">
            {remainingForFreeShipping > 0 ? (
              <span>
                Add{' '}
                <strong className="font-mono text-[#D4AF37] tabular-nums">
                  ${remainingForFreeShipping.toLocaleString()}
                </strong>{' '}
                for complimentary insured express shipping
              </span>
            ) : (
              <span className="text-[#D4AF37] font-medium">
                Complimentary insured express shipping unlocked
              </span>
            )}
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#D4AF37] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[#141418] text-[#D4AF37]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-medium text-[#F4F4F5]">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#A1A1AA]">
                Explore our tailored suits, structured pant coats, and wide-pleat baggy trousers.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate({ page: 'shop', category: 'All' });
                }}
                className="mt-6 rounded-md bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.size}-${item.colorway}`}
                  className="flex gap-4 border-b border-white/[0.06] pb-5 last:border-b-0"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md border border-white/10 bg-[#141418]">
                    <SmartImage src={item.image} alt={item.name} />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            setIsCartOpen(false);
                            navigate({ page: 'product', slug: item.slug });
                          }}
                          className="text-left font-display text-lg font-medium text-[#F4F4F5] hover:text-[#D4AF37] transition-colors"
                        >
                          {item.name}
                        </button>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-[#A1A1AA]">
                          <span>Size {item.size}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.colorway}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.size, item.colorway)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#71717A] hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-white/10 bg-[#141418]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.colorway, -1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#A1A1AA] hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs tabular-nums text-[#F4F4F5]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.colorway, 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#A1A1AA] hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-medium text-[#F4F4F5] tabular-nums">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {cart.length > 0 && (
          <div className="border-t border-white/[0.08] bg-[#111114] px-6 py-5">
            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="mb-4 flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Privilege code (try KASH10)"
                aria-label="Promo code"
                className="flex-1 rounded-md border border-white/10 bg-[#09090B] px-3 py-2 text-xs text-[#F4F4F5] placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md border border-white/15 bg-[#18181D] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                Apply
              </button>
            </form>
            {promoFeedback && (
              <p
                className={`mb-3 text-xs ${
                  promoFeedback.ok ? 'text-[#D4AF37]' : 'text-red-400'
                }`}
              >
                {promoFeedback.message}
              </p>
            )}
            {promoCode && (
              <div className="mb-3 flex items-center justify-between text-xs text-[#D4AF37]">
                <span>Privilege Applied ({promoCode})</span>
                <button
                  type="button"
                  onClick={() => {
                    clearPromoCode();
                    setPromoFeedback(null);
                  }}
                  className="underline hover:text-[#E8C966]"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#A1A1AA]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${cartSubtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#D4AF37]">
                  <span>Privilege Discount (10%)</span>
                  <span className="font-mono tabular-nums">-${discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-white/[0.06] pt-2.5 text-base font-semibold text-[#F4F4F5]">
                <span>Estimated Total</span>
                <span className="font-mono text-[#D4AF37] tabular-nums">
                  ${estimatedTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#09090B] hover:bg-[#E8C966] transition-colors"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Proceed to Secure Checkout</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
