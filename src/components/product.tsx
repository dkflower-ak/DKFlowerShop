'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Heart, Minus, Plus, ShoppingCart, Star, MessageCircle, Share2, Link2, Check, Zap, Truck, Phone, ArrowRight } from 'lucide-react';
import { useStore } from './store';
import { SameDayCountdown } from './countdown';
import { business } from '@/config/business';
import { formatPrice, isCutout, type Product } from '@/data/products';
import { MSG, whatsappUrl } from '@/lib/whatsapp';

export function ProductImg({ src, alt, position, className = '' }: { src: string; alt: string; position?: string; className?: string }) {
  return (
    <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position || 'center' }}
      className={`h-full w-full ${isCutout(src) ? 'object-contain p-3' : 'object-cover'} ${className}`} />
  );
}

export function Rating({ p, size = 14 }: { p: Product; size?: number }) {
  if (!p.rating) return null;
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted">
      <Star size={size} className="fill-amber-400 text-amber-400" />
      <b className="font-semibold text-ink">{p.rating}</b>{p.reviews ? ` (${p.reviews})` : ''}
    </span>
  );
}

export function WishButton({ slug, className = '' }: { slug: string; className?: string }) {
  const { wishlist, toggleWish } = useStore();
  const on = wishlist.includes(slug);
  return (
    <button type="button" aria-label={on ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={on}
      onClick={(e) => { e.preventDefault(); toggleWish(slug); }}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/95 shadow-sm transition hover:scale-110 ${className}`}>
      <Heart size={18} className={on ? 'fill-brand text-brand' : 'text-ink'} />
    </button>
  );
}

export function useCartQty(slug: string) {
  const { cart, ready } = useStore();
  return ready ? cart.find((l) => l.product.slug === slug)?.quantity ?? 0 : 0;
}

const STEP = { sm: 'h-8 w-8', md: 'h-10 w-10', lg: 'h-11 w-11' };

const TONE = { plain: 'border border-blush-200 bg-white', solid: 'bg-brand text-white', outline: 'border-2 border-brand bg-white text-brand' };

export function Stepper({ value, onChange, size = 'lg', solid = false, outline = false, className = '' }: { value: number; onChange: (n: number) => void; size?: keyof typeof STEP; solid?: boolean; outline?: boolean; className?: string }) {
  const b = `grid ${STEP[size]} place-items-center rounded-full transition disabled:opacity-40 ${solid ? 'hover:bg-white/15' : 'hover:bg-blush-100'}`;
  return (
    <div className={`flex w-full items-center justify-between rounded-full ${TONE[solid ? 'solid' : outline ? 'outline' : 'plain']} ${className}`}>
      <button type="button" className={b} aria-label="Decrease quantity" onClick={() => onChange(value - 1)}><Minus size={size === 'sm' ? 14 : 16} /></button>
      <span className="min-w-8 text-center text-sm font-bold" aria-live="polite">{value}</span>
      <button type="button" className={b} aria-label="Increase quantity" disabled={value >= 99} onClick={() => onChange(value + 1)}><Plus size={size === 'sm' ? 14 : 16} /></button>
    </div>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { add, setQty } = useStore();
  const qty = useCartQty(p.slug);
  const deco = p.categories.includes('Decoration');
  return (
    <div className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <Link href={`/shop/${p.slug}`} className="block aspect-square overflow-hidden bg-gradient-to-br from-blush to-blush-100">
          <ProductImg src={p.image} alt={p.name} position={p.position} className="transition duration-500 group-hover:scale-105" />
        </Link>
        {deco && <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-brand shadow-sm">Decoration</span>}
        <WishButton slug={p.slug} className="absolute right-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link href={`/shop/${p.slug}`} className="line-clamp-1 text-sm font-semibold hover:text-brand sm:text-[15px]">{p.name}</Link>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className={p.price ? 'text-base font-bold sm:text-lg' : 'text-sm font-semibold text-muted'}>{formatPrice(p.price)}</span>
          <Rating p={p} />
        </div>
        <div className="mt-auto pt-3">
          {!p.price ? <a target="_blank" rel="noopener" href={whatsappUrl(MSG.product(p))} className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border-2 border-[#25D366] text-xs font-semibold text-[#128C4A] transition hover:bg-[#25D366] hover:text-white sm:text-sm"><MessageCircle size={16} />Ask Price</a> : qty > 0 ? <Stepper size="md" solid value={qty} onChange={(n) => setQty(p.slug, n)} /> : (
            <button onClick={() => add(p)}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border-2 border-brand/80 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white sm:text-sm">
              <ShoppingCart size={16} />Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductGallery({ p }: { p: Product }) {
  const [i, setI] = useState(0);
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row md:sticky md:top-24 md:self-start">
      {p.gallery.length > 1 && (
        <div className="flex gap-3 sm:flex-col">
          {p.gallery.map((g, n) => (
            <button key={g} onClick={() => setI(n)} aria-label={`View image ${n + 1}`}
              className={`h-16 w-16 overflow-hidden rounded-xl border-2 bg-blush transition sm:h-20 sm:w-20 ${i === n ? 'border-brand' : 'border-transparent opacity-70 hover:opacity-100'}`}>
              <ProductImg src={g} alt="" position={p.position} />
            </button>
          ))}
        </div>
      )}
      <div className="relative aspect-square flex-1 overflow-hidden rounded-3xl bg-gradient-to-br from-blush-100 via-blush to-blush-200">
        <ProductImg key={i} src={p.gallery[i]} alt={p.name} position={p.position} className="fade-up" />
      </div>
    </div>
  );
}

/** "Buy Now": puts one in the cart (if it isn't there yet) and jumps straight to checkout. */
function useBuyNow(p: Product) {
  const { add } = useStore();
  const router = useRouter();
  const inCart = useCartQty(p.slug);
  return () => { if (!inCart) add(p, 1, true); router.push('/cart'); };
}

/** Wishlist, share and copy-link as one row of equal pills under the buy buttons. */
export function ShareButtons({ p }: { p: Product }) {
  const { wishlist, toggleWish } = useStore();
  const saved = wishlist.includes(p.slug);
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    const text = `${p.name} at DK Flower Shop`;
    if (navigator.share) { try { await navigator.share({ title: p.name, text, url }); } catch {} return; }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, '_blank', 'noopener');
  };
  const copy = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  const cls = 'inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-blush-200 px-2 text-xs font-semibold transition hover:border-brand hover:text-brand';
  return (
    <div className="grid grid-cols-3 gap-2">
      <button type="button" onClick={() => toggleWish(p.slug)} aria-pressed={saved} className={`${cls} ${saved ? 'border-brand text-brand' : ''}`}>
        <Heart size={14} className={saved ? 'fill-brand text-brand' : ''} />{saved ? 'Saved' : 'Wishlist'}
      </button>
      <button type="button" onClick={share} className={cls}><Share2 size={14} />Share</button>
      <button type="button" onClick={copy} className={cls}>{copied ? <><Check size={14} className="text-green-600" />Copied!</> : <><Link2 size={14} />Copy link</>}</button>
    </div>
  );
}

/** Every buy-box button shares one height so the rows line up. */
const BTN = 'h-12 px-3 py-0';

export function BuyBox({ p }: { p: Product }) {
  const { add, setQty } = useStore();
  const inCart = useCartQty(p.slug);
  const buy = useBuyNow(p);
  if (!p.price) return (
    <div id="buybox">
      <p className="mb-5 rounded-xl bg-blush px-4 py-3 text-sm">Message or call us for the latest price of this design.</p>
      <div className="grid gap-3">
        <a className={`btn-wa w-full ${BTN}`} target="_blank" rel="noopener" href={whatsappUrl(MSG.product(p))}><MessageCircle size={18} />Ask Price on WhatsApp</a>
        <a href={`tel:${business.phone}`} className={`btn-outline w-full ${BTN}`}><Phone size={18} />Call {business.displayPhone}</a>
      </div>
      <div className="mt-5"><ShareButtons p={p} /></div>
    </div>
  );
  return (
    <div id="buybox">
      <div className="mb-5 flex items-center gap-2.5 rounded-xl bg-blush px-4 py-3 text-sm"><Truck size={18} className="shrink-0 text-brand" /><SameDayCountdown /></div>
      <div className="grid grid-cols-2 gap-3">
        {/* Nothing is "selected" until it's in the cart: Add to Cart, then it turns into the cart quantity stepper */}
        {inCart > 0
          ? <Stepper outline value={inCart} onChange={(n) => setQty(p.slug, n)} className="h-12 px-0.5" />
          : <button className={`btn-outline ${BTN}`} onClick={() => add(p)}><ShoppingCart size={18} />Add to Cart</button>}
        {inCart > 0
          ? <Link href="/cart" className={`btn-primary ${BTN}`}>Go to Cart<ArrowRight size={18} /></Link>
          : <button className={`btn-primary ${BTN}`} onClick={buy}><Zap size={18} />Buy Now</button>}
      </div>
      {inCart > 0 && <p className="mt-2 flex items-center gap-1.5 pl-1 text-xs font-medium text-green-700"><Check size={14} />{inCart} in your cart</p>}
      <a className={`btn-wa mt-3 w-full ${BTN}`} target="_blank" rel="noopener" href={whatsappUrl(MSG.product(p, inCart || 1))}><MessageCircle size={18} />Order on WhatsApp</a>
      <div className="mt-5"><ShareButtons p={p} /></div>
    </div>
  );
}

/** Mobile-only bottom bar shown whenever the main buy box is off-screen. */
export function StickyBuyBar({ p }: { p: Product }) {
  const { add, setCartOpen } = useStore();
  const inCart = useCartQty(p.slug);
  const buy = useBuyNow(p);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById('buybox');
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const b = document.body;
    if (show && window.innerWidth < 768) b.dataset.stickyBar = ''; else delete b.dataset.stickyBar;
    return () => { delete b.dataset.stickyBar; };
  }, [show]);

  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-blush-200 bg-white/95 px-4 pt-3 shadow-[0_-8px_24px_-12px_rgba(0,0,0,.25)] backdrop-blur transition-transform duration-300 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden ${show ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}>
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted">{p.name}</p>
          <p className="text-lg font-bold leading-tight text-brand">{formatPrice(p.price)}</p>
        </div>
        {!p.price ? <a className="btn-wa h-11 px-5 py-0" target="_blank" rel="noopener" href={whatsappUrl(MSG.product(p))}><MessageCircle size={18} />Ask Price</a> : <>{inCart > 0
          ? <button onClick={() => setCartOpen(true)} className="btn-outline h-11 gap-1.5 px-4 py-0" aria-label={`${inCart} in cart, open cart`}><ShoppingCart size={18} />{inCart}<span className="-ml-0.5 hidden min-[400px]:inline">in cart</span></button>
          : <button onClick={() => add(p)} className="btn-outline h-11 px-4 py-0" aria-label="Add to cart"><ShoppingCart size={18} /><span className="hidden min-[400px]:inline">Add</span></button>}
        {inCart > 0
          ? <Link href="/cart" className="btn-primary h-11 px-5 py-0">Go to Cart</Link>
          : <button onClick={buy} className="btn-primary h-11 px-5 py-0"><Zap size={18} />Buy Now</button>}</>}
      </div>
    </div>
  );
}

const CARE = [
  'Trim 1-2 cm off the stems at an angle as soon as you receive them.',
  'Place in a clean vase with fresh, room-temperature water.',
  'Change the water daily and re-trim the stems every two days.',
  'Keep away from direct sunlight, heat, AC vents and ripening fruit.',
  'Remove wilted flowers and any leaves below the water line.',
];
const BOOKING = [
  'Book at least 2-3 days in advance (1-2 weeks for weddings and big events).',
  'Share venue photos, size and your colour theme with us.',
  'Our team arrives before your event to set everything up.',
  'Final design, flowers and timing are confirmed with you.',
];

export function ProductTabs({ p }: { p: Product }) {
  const deco = p.categories.includes('Decoration');
  const [t, setT] = useState(0);
  const tabs: [string, React.ReactNode][] = [
    ['Description', <>
      <p>{p.description}</p>
      <h3 className="mt-5 font-semibold text-ink">What’s included</h3>
      <ul className="mt-2 space-y-1.5">{(deco ? ['Fresh flowers as pictured', 'On-site setup by our florists', 'Design & timing confirmed with you'] : ['Fresh flowers as pictured', 'Premium wrapping & ribbon', 'Free personalised message card']).map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand" />{x}</li>)}</ul>
      <p className="mt-5 text-xs">Flowers are seasonal. If a stem is unavailable we replace it with one of equal or higher value, matching the colour and style.</p>
    </>],
    [deco ? 'Booking Tips' : 'Flower Care', <ol key="c" className="list-decimal space-y-2 pl-5">{(deco ? BOOKING : CARE).map((x) => <li key={x}>{x}</li>)}</ol>],
    ['Delivery Info', <>
      <p>Same-day delivery is often possible. Message us to confirm the delivery time and charges for your area.</p>
      <p className="mt-4">Choose your delivery date, preferred time and gift message at checkout. We deliver to {business.areas.join(', ')} and nearby areas.</p>
      <p className="mt-2"><Link href="/policies/delivery" className="font-semibold text-brand hover:underline">Read our delivery policy</Link></p>
    </>],
  ];
  return (
    <section className="mt-12 md:mt-16">
      <div role="tablist" aria-label="Product information" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-blush-200">
        {tabs.map(([label], i) => (
          <button key={label} role="tab" aria-selected={t === i} onClick={() => setT(i)}
            className={`relative shrink-0 px-4 py-3 text-sm font-semibold transition md:text-base ${t === i ? 'text-brand' : 'text-muted hover:text-ink'}`}>
            {label}{t === i && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand" />}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="max-w-3xl py-6 text-sm leading-relaxed text-muted md:text-base">{tabs[t][1]}</div>
    </section>
  );
}
