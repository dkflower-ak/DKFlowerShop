'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingCart, X, Phone, MapPin, Clock, MessageCircle, ArrowRight, ChevronDown } from 'lucide-react';
import { Logo } from './logo';
import { useStore } from './store';
import { SameDayCountdown } from './countdown';
import { useEscape, useLockBody } from './hooks';
import { areaSlug } from './seo';
import { business } from '@/config/business';
import { products, formatPrice, CATEGORIES } from '@/data/products';
import { services } from '@/data/services';
import { whatsappUrl } from '@/lib/whatsapp';

const shopLink = (c: string) => `/shop?c=${encodeURIComponent(c)}`;
const COUNT: Record<string, number> = Object.fromEntries(CATEGORIES.map((c) => [c, products.filter((p) => p.categories.includes(c)).length]));
const MENUS: Record<string, [string, string, number?][]> = {
  products: [['All Flowers', '/shop', products.length], ...CATEGORIES.map((c) => [c, shopLink(c), COUNT[c]] as [string, string, number])],
  services: [...services.map((s) => [s.title, s.href || '/services'] as [string, string]), ['Corporate & Bulk Orders', '/corporate'], ['Daily Puja Flowers', '/puja-flowers-subscription']],
};
const NAV: { href: string; label: string; menu?: 'products' | 'services' }[] = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Products', menu: 'products' },
  { href: '/services', label: 'Services', menu: 'services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const path = usePathname();
  const { count, ready, bump, setCartOpen } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const closeMenu = useCallback(() => setMenu(false), []);

  useEffect(() => { setMenu(false); setSearch(false); (document.activeElement as HTMLElement | null)?.blur?.(); }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useLockBody(menu || search);
  useEscape(menu, closeMenu);

  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand text-white">
        <div className="container flex min-h-9 items-center justify-center gap-4 py-1.5 text-center text-[11px] leading-snug sm:justify-between sm:py-0 sm:text-left sm:text-xs">
          <p className="sm:hidden">
            🌹 Same-day delivery in Delhi Cantt ·{' '}
            <a href={`tel:${business.phone}`} className="font-semibold underline underline-offset-2">Call</a> /{' '}
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2">Message</a>
          </p>
          <p className="hidden truncate sm:block">🌹 <SameDayCountdown /></p>
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <a href={`tel:${business.phone}`} className="inline-flex items-center gap-1.5 hover:underline"><Phone size={13} />{business.displayPhone}</a>
            <span className="inline-flex items-center gap-1.5"><Clock size={13} />Open 24 × 7</span>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow ${scrolled ? 'border-blush-200 shadow-sm' : 'border-transparent'}`}>
        <div className="container flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <div key={n.href} className="group relative">
                <Link href={n.href} className={`relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition hover:text-brand ${active(n.href) ? 'text-brand' : 'text-ink'}`}>
                  {n.label}{n.menu && <ChevronDown size={14} className="transition group-hover:rotate-180" />}
                  {active(n.href) && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand" />}
                </Link>
                {n.menu && (
                  <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className={`card grid gap-0.5 p-3 shadow-2xl ${n.menu === 'products' ? 'w-[420px] grid-cols-2' : 'w-[640px] grid-cols-3'}`}>
                      {MENUS[n.menu].map(([label, href, c]) => (
                        <Link key={label} href={href} className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-ink transition hover:bg-blush hover:text-brand">
                          <span>{label}</span>{c !== undefined && <span className="rounded-full bg-blush-100 px-2 text-[11px] font-semibold text-brand">{c}</span>}
                        </Link>
                      ))}
                      <Link href={n.href} className={`mt-1 flex items-center justify-center gap-1 rounded-lg bg-blush px-3 py-2.5 text-sm font-semibold text-brand hover:bg-blush-100 ${n.menu === 'products' ? 'col-span-2' : 'col-span-3'}`}>
                        {n.menu === 'products' ? 'Shop all flowers' : 'View all services'} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <button className="icon-btn" aria-label="Search flowers" onClick={() => setSearch(true)}><Search size={20} /></button>
            <button className="icon-btn" aria-label={`Open cart, ${count} items`} onClick={() => setCartOpen(true)}>
              <ShoppingCart size={20} />
              <span key={bump} className={`absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white ${bump ? 'bump' : ''}`}>{ready ? count : 0}</span>
            </button>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-primary ml-2 hidden !px-5 !py-2.5 md:inline-flex lg:hidden xl:inline-flex"><MessageCircle size={16} />Order Now</a>
            <button className="icon-btn lg:hidden" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><Menu size={22} /></button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet drawer */}
      <div className={`fixed inset-0 z-[60] overflow-hidden lg:hidden ${menu ? '' : 'pointer-events-none invisible'}`} aria-hidden={!menu}>
        <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${menu ? 'opacity-100' : 'opacity-0'}`} onClick={closeMenu} />
        <aside role="dialog" aria-modal="true" aria-label="Menu" className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${menu ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between border-b border-blush-200 p-5"><Logo onNavigate={closeMenu} /><button className="icon-btn" aria-label="Close menu" onClick={closeMenu}><X size={22} /></button></div>
          <nav className="flex-1 overflow-y-auto p-4">
            {NAV.map((n) => n.menu ? (
              <div key={n.href}>
                <div className="flex items-center">
                  <Link href={n.href} className={`flex-1 rounded-xl px-4 py-3 text-base font-medium ${active(n.href) ? 'text-brand' : ''}`}>{n.label}</Link>
                  <button className="icon-btn" aria-label={`Show ${n.label}`} aria-expanded={sub === n.menu} onClick={() => setSub(sub === n.menu ? null : n.menu!)}>
                    <ChevronDown size={20} className={`transition ${sub === n.menu ? 'rotate-180 text-brand' : ''}`} />
                  </button>
                </div>
                {sub === n.menu && (
                  <div className="mb-2 ml-4 grid border-l-2 border-blush-200 pl-3 fade-up">
                    {MENUS[n.menu].map(([label, href, c]) => (
                      <Link key={label} href={href} className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-blush hover:text-brand">
                        {label}{c !== undefined && <span className="text-xs">{c}</span>}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={n.href} href={n.href} className={`block rounded-xl px-4 py-3 text-base font-medium ${active(n.href) ? 'bg-blush-100 text-brand' : 'hover:bg-blush'}`}>{n.label}</Link>
            ))}
          </nav>
          <div className="space-y-3 border-t border-blush-200 p-5">
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-primary w-full"><MessageCircle size={18} />Order Now</a>
            <a href={`tel:${business.phone}`} className="btn-outline w-full"><Phone size={18} />Call {business.displayPhone}</a>
          </div>
        </aside>
      </div>

      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </>
  );
}

const POPULAR = ['Red roses', 'Birthday', 'Lily', 'Orchid', 'Car decoration', 'Room decoration'];

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); }, []);
  useEscape(true, onClose);
  const term = q.trim().toLowerCase();
  const words = term.split(/\s+/).filter(Boolean);
  const results = words.length ? products.filter((p) => { const hay = `${p.name} ${p.categories.join(' ')}`.toLowerCase(); return words.every((w) => hay.includes(w.replace(/s$/, ''))); }).slice(0, 6) : [];

  return (
    <div className="fixed inset-0 z-[65] bg-ink/40 backdrop-blur-sm" onClick={onClose}>
      <div className="container pt-16 md:pt-24" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl fade-up">
          <form className="flex items-center gap-3 border-b border-blush-200 px-4 sm:px-5" onSubmit={(e) => { e.preventDefault(); router.push(`/shop${term ? `?q=${encodeURIComponent(q.trim())}` : ''}`); }}>
            <Search size={20} className="shrink-0 text-muted" />
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search roses, birthday, decoration…" aria-label="Search" className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none" />
            <button type="button" className="icon-btn" aria-label="Close search" onClick={onClose}><X size={20} /></button>
          </form>
          {!term && (
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.map((s) => <button key={s} onClick={() => setQ(s)} className="rounded-full border border-blush-200 px-3 py-1.5 text-sm hover:border-brand hover:text-brand">{s}</button>)}
              </div>
            </div>
          )}
          {term && (
            <ul className="max-h-[60vh] overflow-y-auto p-2">
              {results.length ? results.map((p) => (
                <li key={p.slug}>
                  <Link href={`/shop/${p.slug}`} className="flex items-center gap-4 rounded-xl p-2 hover:bg-blush">
                    <img src={p.image} alt="" className="h-12 w-12 shrink-0 rounded-lg bg-blush object-cover" />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.name}</span>
                    <span className="text-sm font-bold text-brand">{formatPrice(p.price)}</span>
                  </Link>
                </li>
              )) : <li className="p-6 text-center text-sm text-muted">No flowers found for “{q}”. Try “rose” or “birthday”.</li>}
              {results.length > 0 && <li><button onClick={() => router.push(`/shop?q=${encodeURIComponent(q.trim())}`)} className="w-full rounded-xl p-3 text-center text-sm font-semibold text-brand hover:bg-blush">See all results</button></li>}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

const FOOTER: [string, [string, string][]][] = [
  ['Shop', [['All Flowers', '/shop'], ...CATEGORIES.slice(0, 6).map((c) => [c, shopLink(c)] as [string, string])]],
  ['Company', [['About Us', '/about'], ['Services', '/services'], ['Corporate & Bulk', '/corporate'], ['Daily Puja Flowers', '/puja-flowers-subscription'], ['Flower Guides', '/guides'], ['Contact', '/contact']]],
  ['Help', [['Delivery Policy', '/policies/delivery'], ['Refund & Cancellation', '/policies/refund'], ['Terms & Conditions', '/policies/terms'], ['Privacy Policy', '/policies/privacy']]],
];

export function Footer() {
  return (
    <footer className="mt-20 bg-[#2A1418] text-white/75">
      <div className="container grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">Fresh flowers, custom bouquets, wedding, car & room decoration in Delhi Cantt, made with love, delivered with care.</p>
          <p className="mt-3 text-xs text-white/55">{business.categories.join(' • ')}</p>
        </div>
        {FOOTER.map(([title, links]) => (
          <div key={title}>
            <h3 className="mb-4 font-semibold text-white">{title}</h3>
            <ul className="space-y-2.5 text-sm">{links.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}</ul>
          </div>
        ))}
        <div className="col-span-2 sm:col-span-1">
          <h3 className="mb-4 font-semibold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-brand-light" /><a href={`tel:${business.phone}`} className="hover:text-white">{business.displayPhone}</a></li>
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-light" /><a href={business.map} target="_blank" rel="noopener" className="hover:text-white">{business.addressLines.join(' ')}</a></li>
            <li className="flex gap-3"><Clock size={16} className="mt-0.5 shrink-0 text-brand-light" />Open 24 × 7</li>
          </ul>
          <a href={whatsappUrl()} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white hover:underline">Message Us <ArrowRight size={14} /></a>
        </div>
      </div>
      <div className="container border-t border-white/10 py-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-white/60">Flower delivery in</p>
        <div className="flex flex-wrap gap-2">
          {business.areas.map((a) => <Link key={a} href={`/flower-delivery/${areaSlug(a)}`} title={`Flower delivery in ${a}`} className="rounded-full border border-white/15 px-3 py-1 text-xs transition hover:border-white hover:text-white">{a}</Link>)}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {business.name}. All rights reserved.</div>
    </footer>
  );
}
