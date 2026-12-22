'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Search, X, Heart } from 'lucide-react';
import { products, CATEGORIES } from '@/data/products';
import { ProductCard } from '@/components/product';
import { useStore } from '@/components/store';

const SORTS = { featured: 'Featured', low: 'Price: Low to High', high: 'Price: High to Low' } as const;
const PAGE = 12;
const EASE = [0.22, 1, 0.36, 1] as const;
const COUNT: Record<string, number> = { All: products.length, ...Object.fromEntries(CATEGORIES.map((c) => [c, products.filter((p) => p.categories.includes(c)).length])) };

export function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();
  const { wishlist } = useStore();
  const cat = params.get('c') || 'All';
  const q = params.get('q') || '';
  const sort = (params.get('s') || 'featured') as keyof typeof SORTS;
  const [term, setTerm] = useState(q);
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setTerm(q), [q]);
  useEffect(() => setLimit(PAGE), [cat, q, sort]);
  const gridRef = useRef<HTMLDivElement>(null);
  const firstNew = useRef(-1);
  const loadMore = () => { firstNew.current = limit; setLimit((l) => l + PAGE); };
  useEffect(() => {
    const el = gridRef.current?.children[firstNew.current] as HTMLElement | undefined;
    if (!el) return;
    firstNew.current = -1;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 150, behavior: 'smooth' });
  }, [limit]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    const qs = next.toString();
    router.replace(`/shop${qs ? `?${qs}` : ''}`, { scroll: false });
  };

  const list = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let r = products.filter((p) => {
      if (cat !== 'All' && !(cat === 'Wishlist' ? wishlist.includes(p.slug) : p.categories.includes(cat))) return false;
      const hay = `${p.name} ${p.categories.join(' ')} ${p.description}`.toLowerCase();
      return words.every((w) => hay.includes(w.replace(/s$/, '')));
    });
    if (sort === 'low') r = [...r].sort((a, b) => (a.price || 1e9) - (b.price || 1e9));
    if (sort === 'high') r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [cat, q, sort, wishlist]);

  const tabs = ['All', ...CATEGORIES, ...(wishlist.length ? ['Wishlist'] : [])];

  return (
    <>
      {/* Sticky category chips */}
      <div className="sticky top-16 z-30 -mx-4 mt-6 border-b border-blush-200/70 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:top-[72px] lg:-mx-8 lg:px-8">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {tabs.map((t) => {
            const on = cat === t;
            const n = t === 'Wishlist' ? wishlist.length : COUNT[t];
            return (
              <button key={t} onClick={() => set('c', t === 'All' ? '' : t)} aria-pressed={on}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition ${on ? 'border-brand bg-brand text-white shadow-card' : 'border-blush-200 bg-white hover:border-brand hover:text-brand'}`}>
                {t === 'Wishlist' && <Heart size={14} className={on ? 'fill-white' : 'fill-brand text-brand'} />}
                {t === 'All' ? 'All Flowers' : t}
                <span className={`rounded-full px-1.5 text-[11px] font-semibold ${on ? 'bg-white/20' : 'bg-blush-100 text-brand'}`}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-80">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input value={term} placeholder="Search flowers…" aria-label="Search flowers" className="input !rounded-full pl-11 pr-10"
            onChange={(e) => { setTerm(e.target.value); set('q', e.target.value); }} />
          {term && <button aria-label="Clear search" onClick={() => { setTerm(''); set('q', ''); }} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-brand"><X size={18} /></button>}
        </div>
        <div className="flex items-center justify-between gap-3 text-sm sm:justify-end">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span key={list.length} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="text-muted">
              {list.length} {list.length === 1 ? 'item' : 'items'}
            </motion.span>
          </AnimatePresence>
          <select value={sort} onChange={(e) => set('s', e.target.value === 'featured' ? '' : e.target.value)} className="input !w-auto !rounded-full !py-2" aria-label="Sort products">
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>

      <MotionConfig reducedMotion="user">
        {/* Results: cards that stop matching fade out, the rest glide into place, new matches fade up in a quick stagger */}
        <div ref={gridRef} className="relative mt-6 grid grid-cols-2 gap-3 [overflow-anchor:none] sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.slice(0, limit).map((p, i) => (
              <motion.div key={p.slug} layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
                transition={{ duration: 0.35, ease: EASE, delay: Math.min(i % PAGE, 8) * 0.035, layout: { duration: 0.4, ease: EASE } }}>
                <ProductCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {list.length ? (
            <motion.div key="more" layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
              className="mt-10 flex flex-col items-center gap-3">
              <p className="text-sm text-muted">Showing {Math.min(limit, list.length)} of {list.length}</p>
              {list.length > limit && (
                <>
                  <div className="h-1 w-48 overflow-hidden rounded-full bg-blush-100"><div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(limit / list.length) * 100}%` }} /></div>
                  <button className="btn-outline mt-1" onClick={loadMore}>Load more flowers</button>
                </>
              )}
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: EASE, delay: 0.1 }}
              className="mt-4 rounded-3xl bg-blush p-12 text-center">
              <Search size={28} className="mx-auto mb-3 text-brand/60" />
              <p className="font-semibold">No flowers match your search.</p>
              <button className="btn-outline mt-5" onClick={() => { setTerm(''); router.replace('/shop', { scroll: false }); }}>Clear filters</button>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </>
  );
}
