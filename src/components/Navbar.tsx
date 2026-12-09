import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AppRoute } from '../types';

const NAV_ITEMS: { label: string; route: AppRoute; page: AppRoute['page'] }[] = [
  { label: 'Home', route: { page: 'home' }, page: 'home' },
  { label: 'Shop', route: { page: 'shop', category: 'All' }, page: 'shop' },
  { label: 'Services', route: { page: 'services' }, page: 'services' },
  { label: 'About', route: { page: 'about' }, page: 'about' },
  { label: 'FAQ', route: { page: 'faq' }, page: 'faq' },
  { label: 'Contact', route: { page: 'contact' }, page: 'contact' },
];

export const Navbar: React.FC = () => {
  const { route, navigate, cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (target: AppRoute) => {
    setMobileMenuOpen(false);
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav({ page: 'home' });
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F4F4F5] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
        >
          KASH CLOTHES
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive =
              route.page === item.page ||
              (item.page === 'shop' && route.page === 'product');
            return (
              <a
                key={item.label}
                href={item.page === 'home' ? '#/' : `#/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm ${
                  isActive ? 'text-[#D4AF37]' : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#D4AF37]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search Trigger & Primary Bag CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search menswear catalog"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#111114] text-[#D4D4D8] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#D4AF37] px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide text-[#09090B] hover:bg-[#E8C966] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C966] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#111114] text-[#F4F4F5] hover:border-[#D4AF37]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#0D0D10] px-4 py-4"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = route.page === item.page;
              return (
                <a
                  key={item.label}
                  href={item.page === 'home' ? '#/' : `#/${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#D4AF37]/10 text-[#D4AF37]'
                      : 'text-[#D4D4D8] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#D4AF37]">Active</span>}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
