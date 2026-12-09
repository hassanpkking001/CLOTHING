import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AppRoute, CartItem, OrderRecord, Product } from '../types';
import { PRODUCTS } from '../data/catalog';

interface StoreContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  promoCode: string;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  discountAmount: number;
  addToCart: (product: Product, size: string, colorway: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, colorway: string, delta: number) => void;
  removeFromCart: (productId: string, size: string, colorway: string) => void;
  clearCart: () => void;
  orders: OrderRecord[];
  placeOrder: (order: Omit<OrderRecord, 'orderNumber' | 'createdAt' | 'status'>) => OrderRecord;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'kash_clothes_cart_v1';
const ORDERS_STORAGE_KEY = 'kash_clothes_orders_v1';

function parseHashToRoute(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');

  if (pathPart === '/' || pathPart === '') return { page: 'home' };
  if (pathPart === '/shop') {
    const cat = params.get('category');
    const q = params.get('q') || undefined;
    const validCats = ['All', 'Suits', 'Pant Coats', 'Baggy Pants'] as const;
    const category = validCats.includes(cat as (typeof validCats)[number])
      ? (cat as (typeof validCats)[number])
      : 'All';
    return { page: 'shop', category, query: q };
  }
  if (pathPart.startsWith('/product/')) {
    const slug = pathPart.replace('/product/', '');
    return { page: 'product', slug };
  }
  if (pathPart === '/about') return { page: 'about' };
  if (pathPart === '/services') return { page: 'services' };
  if (pathPart === '/faq') return { page: 'faq' };
  if (pathPart === '/contact') return { page: 'contact' };
  if (pathPart === '/checkout') return { page: 'checkout' };
  return { page: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop': {
      const p = new URLSearchParams();
      if (route.category && route.category !== 'All') p.set('category', route.category);
      if (route.query) p.set('q', route.query);
      const qs = p.toString();
      return qs ? `#/shop?${qs}` : '#/shop';
    }
    case 'product':
      return `#/product/${route.slug}`;
    case 'about':
      return '#/about';
    case 'services':
      return '#/services';
    case 'faq':
      return '#/faq';
    case 'contact':
      return '#/contact';
    case 'checkout':
      return '#/checkout';
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute());
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update dynamic document title for SEO
  useEffect(() => {
    let title = 'KASH CLOTHES – Precision Luxury Menswear, Suits & Trousers';
    if (route.page === 'shop') {
      title =
        route.category && route.category !== 'All'
          ? `${route.category} | KASH CLOTHES`
          : 'Shop Menswear Collection | KASH CLOTHES';
    } else if (route.page === 'product') {
      const prod = PRODUCTS.find((p) => p.slug === route.slug);
      if (prod) title = `${prod.name} | KASH CLOTHES`;
    } else if (route.page === 'about') {
      title = 'About the Atelier | KASH CLOTHES';
    } else if (route.page === 'services') {
      title = 'Bespoke Tailoring & Services | KASH CLOTHES';
    } else if (route.page === 'faq') {
      title = 'Frequently Asked Questions | KASH CLOTHES';
    } else if (route.page === 'contact') {
      title = 'Contact & Private Showrooms | KASH CLOTHES';
    } else if (route.page === 'checkout') {
      title = 'Secure Checkout | KASH CLOTHES';
    }
    document.title = title;
  }, [route]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const navigate = (next: AppRoute) => {
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (promoCode === 'KASH10') return Math.round(cartSubtotal * 0.1);
    return 0;
  }, [promoCode, cartSubtotal]);

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'KASH10') {
      setPromoCode('KASH10');
      return { ok: true, message: '10% Welcome Privilege applied (KASH10).' };
    }
    return { ok: false, message: 'Code not recognized. Try KASH10 for 10% off.' };
  };

  const clearPromoCode = () => setPromoCode('');

  const addToCart = (product: Product, size: string, colorway: string, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.size === size && i.colorway === colorway
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          slug: product.slug,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          size,
          colorway,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
    showToast(`Added ${product.name} (${size}) to bag`);
  };

  const updateQuantity = (productId: string, size: string, colorway: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.size === size && item.colorway === colorway) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: string, colorway: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size && item.colorway === colorway)
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
  };

  const placeOrder = (
    draft: Omit<OrderRecord, 'orderNumber' | 'createdAt' | 'status'>
  ): OrderRecord => {
    const orderNumber = `KC-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: OrderRecord = {
      ...draft,
      orderNumber,
      createdAt: new Date().toISOString(),
      status: 'Confirmed — Preparing Insured Shipment',
    };
    setOrders((prev) => [record, ...prev]);
    clearCart();
    return record;
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        promoCode,
        applyPromoCode,
        clearPromoCode,
        discountAmount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        orders,
        placeOrder,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
