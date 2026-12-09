import React from 'react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B] text-[#A1A1AA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Summary */}
          <div className="md:col-span-1">
            <span className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F4F4F5]">
              KASH CLOTHES
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              Architectural men&apos;s tailoring in midnight wool and brushed gold hardware. Crafted for precision form and nocturnal presence.
            </p>
            <p className="mt-4 font-mono text-xs text-[#D4AF37]">
              Complimentary Insured Shipping Over $500
            </p>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#F4F4F5]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#/shop?category=Suits"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'shop', category: 'Suits' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Tailored Suits
                </a>
              </li>
              <li>
                <a
                  href="#/shop?category=Pant+Coats"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'shop', category: 'Pant Coats' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Structured Pant Coats
                </a>
              </li>
              <li>
                <a
                  href="#/shop?category=Baggy+Pants"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'shop', category: 'Baggy Pants' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Wide-Pleat Baggy Pants
                </a>
              </li>
              <li>
                <a
                  href="#/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'shop', category: 'All' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Full Menswear Catalog
                </a>
              </li>
            </ul>
          </div>

          {/* House & Services */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#F4F4F5]">
              The House
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'about' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  About the Atelier
                </a>
              </li>
              <li>
                <a
                  href="#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'services' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Bespoke &amp; Alterations
                </a>
              </li>
              <li>
                <a
                  href="#/faq"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'faq' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Client FAQ
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate({ page: 'contact' });
                  }}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Contact Concierge
                </a>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#F4F4F5]">
              Client Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>concierge@kashclothes.com</li>
              <li className="font-mono text-xs text-[#D4D4D8]">+1 (212) 555-0194</li>
              <li>London · New York · Dubai</li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'checkout' })}
                  className="text-xs font-medium text-[#D4AF37] hover:text-[#E8C966] underline underline-offset-4"
                >
                  Proceed to Checkout
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} KASH CLOTHES. All rights reserved.</p>
          <p>English Storefront · Encrypted Checkout &amp; Cash on Delivery Supported</p>
        </div>
      </div>
    </footer>
  );
};
