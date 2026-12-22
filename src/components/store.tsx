'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { products, type Product } from '@/data/products';

type Line = { product: Product; quantity: number };
type Store = {
  cart: Line[]; count: number; total: number; ready: boolean; wishlist: string[]; cartOpen: boolean; bump: number;
  add: (p: Product, qty?: number, silent?: boolean) => void; setQty: (slug: string, n: number) => void; remove: (slug: string) => void; clear: () => void;
  toggleWish: (slug: string) => void; setCartOpen: (open: boolean) => void;
};

const Ctx = createContext<Store | null>(null);
const read = <T,>(key: string, fallback: T): T => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Line[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [toast, setToast] = useState<{ msg: string; cart?: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const raw = read<unknown>('dk-cart', []);
    if (Array.isArray(raw)) {
      setCart(raw.flatMap((r: { product?: { slug?: string }; slug?: string; quantity?: number }) => {
        const product = products.find((p) => p.slug === (r?.product?.slug ?? r?.slug));
        const q = Number(r?.quantity);
        return product && product.price > 0 && Number.isInteger(q) && q > 0 && q < 100 ? [{ product, quantity: q }] : [];
      }));
    }
    const w = read<unknown>('dk-wish', []);
    if (Array.isArray(w)) setWishlist(w.filter((s) => products.some((p) => p.slug === s)));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem('dk-cart', JSON.stringify(cart.map((l) => ({ slug: l.product.slug, quantity: l.quantity }))));
      localStorage.setItem('dk-wish', JSON.stringify(wishlist));
    } catch {}
  }, [cart, wishlist, ready]);

  const notify = useCallback((msg: string, isCart = false) => {
    setToast({ msg, cart: isCart }); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  const add = useCallback((p: Product, qty = 1, silent = false) => {
    if (!p.price) return;
    const n = Math.max(1, Math.floor(qty));
    setCart((c) => c.some((l) => l.product.slug === p.slug)
      ? c.map((l) => l.product.slug === p.slug ? { ...l, quantity: Math.min(99, l.quantity + n) } : l)
      : [...c, { product: p, quantity: Math.min(99, n) }]);
    setBump((b) => b + 1);
    if (!silent) notify(`${p.name} added to cart`, true);
  }, [notify]);

  const setQty = useCallback((slug: string, n: number) =>
    setCart((c) => n < 1 ? c.filter((l) => l.product.slug !== slug) : c.map((l) => l.product.slug === slug ? { ...l, quantity: Math.min(99, Math.floor(n)) } : l)), []);
  const remove = useCallback((slug: string) => setCart((c) => c.filter((l) => l.product.slug !== slug)), []);
  const clear = useCallback(() => setCart([]), []);
  const toggleWish = useCallback((slug: string) => {
    setWishlist((w) => { const has = w.includes(slug); notify(has ? 'Removed from wishlist' : 'Saved to wishlist'); return has ? w.filter((s) => s !== slug) : [...w, slug]; });
  }, [notify]);

  const value = useMemo(() => ({
    cart, wishlist, ready, cartOpen, bump, add, setQty, remove, clear, toggleWish, setCartOpen,
    count: cart.length, // number of different products, not total quantity
    total: cart.reduce((s, l) => s + l.quantity * l.product.price, 0),
  }), [cart, wishlist, ready, cartOpen, bump, add, setQty, remove, clear, toggleWish]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div aria-live="polite" className={`pointer-events-none fixed inset-x-0 top-20 z-[80] flex justify-center px-4 transition-all duration-300 ${toast ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'}`}>
        {toast && (
          <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full bg-ink py-2 pl-4 pr-2 text-sm font-medium text-white shadow-xl">
            <CheckCircle2 size={18} className="shrink-0 text-green-400" /><span className="line-clamp-1">{toast.msg}</span>
            {toast.cart && <button onClick={() => { setToast(null); setCartOpen(true); }} className="ml-1 shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand hover:bg-blush-100">View Cart</button>}
            {!toast.cart && <span className="pr-2" />}
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('StoreProvider missing');
  return s;
}
