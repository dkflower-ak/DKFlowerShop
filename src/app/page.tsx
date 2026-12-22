import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { IconTile, IconDelivery, IconFresh, IconCustom, IconClock, IconShop, IconDesign, IconWholesale, IconChoose, IconChat, IconDelivered } from '@/components/icons';
import { CATEGORIES, getProduct, formatPrice, type Product } from '@/data/products';
import { services } from '@/data/services';
import { business } from '@/config/business';
import { MSG, whatsappUrl } from '@/lib/whatsapp';
import { ProductCard } from '@/components/product';
import { Faq } from '@/components/faq';

const FEATURES = [
  { icon: IconDelivery, title: 'Same-day Delivery', text: 'Delhi Cantt & Nearby' },
  { icon: IconFresh, title: 'Fresh & Premium', text: 'Quality Flowers' },
  { icon: IconCustom, title: 'Customised', text: 'Arrangements' },
  { icon: IconClock, title: '24 × 7', text: 'Service' },
];
const I = (n: string) => `/images/shop/${n}.webp`;
const OCCASION_IMG: Record<string, string> = {
  'Rose Bouquets': I('classic-red-rose-bouquet'), 'Mixed Bouquets': I('rainbow-mixed-bouquet'), 'Lilies & Orchids': I('pink-lily-rose-bouquet'),
  Birthday: I('birthday-lily-bouquet'), Anniversary: I('heart-rose-bouquet'), Wedding: I('wedding-mandap-decoration'),
  Decoration: I('premium-room-decoration'), Sympathy: I('white-elegance-bouquet'), Custom: I('initial-letter-rose-bouquet'),
};
const WHAT_WE_DO = [
  { icon: IconShop, img: I('mixed-colour-rose-bouquet'), title: 'Flower Shop', text: 'Fresh roses, lilies, orchids and seasonal blooms every day in Sadar Bazaar.', href: '/shop' },
  { icon: IconDelivery, img: I('twelve-red-roses'), title: 'Flower Delivery', text: 'Same-day bouquet delivery across Delhi Cantt and nearby areas.', href: '/shop' },
  { icon: IconDesign, img: I('wedding-mandap-decoration'), title: 'Flower Designing', text: 'Weddings, car, room, mandir and event decoration designed by our florists.', href: '/services' },
  { icon: IconWholesale, img: I('wholesale-hydrangea-blue'), title: 'Wholesale Florist', text: 'Loose flowers in bulk for events, decorators and resellers at the best rates.', href: '/corporate' },
];
const PETALS = [
  { l: '14%', s: 14, d: '11s', delay: '0s', x: '40px', r: '300deg', c: '#D33F5A' },
  { l: '34%', s: 10, d: '13s', delay: '3s', x: '-30px', r: '-260deg', c: '#9B1B30' },
  { l: '60%', s: 16, d: '12s', delay: '6s', x: '34px', r: '340deg', c: '#F06A82' },
  { l: '80%', s: 12, d: '14s', delay: '1.5s', x: '-40px', r: '-320deg', c: '#D33F5A' },
  { l: '46%', s: 11, d: '15s', delay: '8.5s', x: '26px', r: '280deg', c: '#B71D38' },
  { l: '90%', s: 9, d: '12s', delay: '10s', x: '-22px', r: '-240deg', c: '#F06A82' },
];
const BESTSELLERS = ['classic-red-rose-bouquet', 'pink-lily-rose-bouquet', 'sunflower-bouquet', 'heart-rose-bouquet', 'pretty-in-pink-roses', 'blue-orchid-white-rose', 'rainbow-mixed-bouquet', 'wedding-car-decoration']
  .map(getProduct).filter((p): p is Product => !!p);
const PACKAGES = ['rose-petal-room-decoration', 'wedding-aisle-decoration', 'mandir-puja-decoration', 'wedding-car-decoration', 'premium-room-decoration', 'wedding-mandap-decoration']
  .map(getProduct).filter((p): p is Product => !!p);
const STEPS = [
  { icon: IconChoose, title: 'Choose your flowers', text: 'Pick a bouquet or decoration package, or ask us for a custom design.' },
  { icon: IconChat, title: 'Order on WhatsApp', text: 'Choose date & time, add a card message and send your order in one tap.' },
  { icon: IconDelivered, title: 'Delivered fresh', text: 'We confirm your order and deliver fresh flowers right to the door.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blush-100 via-blush to-blush-200">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-brand-light/20 blur-3xl" />
        <div className="container relative grid items-center gap-6 py-10 md:grid-cols-2 md:py-16 lg:py-20">
          <div className="fade-up text-center md:text-left">
            <span className="pill bg-white shadow-sm">Florist & Flower Delivery in Delhi Cantt</span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.1] text-brand sm:text-5xl lg:text-6xl">Fresh Flowers for Every Occasion</h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted md:mx-0 lg:text-lg">
              Roses, customised bouquets, wedding garlands, car decoration and event floral decor in Delhi Cantt and nearby areas.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:justify-center md:justify-start">
              <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-primary gap-1.5 px-3 sm:gap-2 sm:px-6">
                <MessageCircle size={18} className="shrink-0" />Order Now
              </a>
              <Link href="/shop" className="btn-outline gap-1.5 px-3 sm:gap-2 sm:px-6">Explore Flowers <ArrowRight size={18} className="hidden shrink-0 min-[380px]:block" /></Link>
            </div>
          </div>
          <div className="bloom relative mx-auto w-full max-w-sm md:max-w-none">
            <div aria-hidden="true" className="glow absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.95)_0%,rgba(255,255,255,.55)_45%,rgba(211,63,90,.12)_70%,transparent_75%)] blur-xl" />
            <div aria-hidden="true" className="float-shadow absolute inset-x-[24%] bottom-[2%] h-7 rounded-[50%] bg-brand/30 blur-xl" />
            <img src="/images/hero-roses.webp" alt="Bouquet of fresh red roses with baby's breath" fetchPriority="high"
              className="float relative mx-auto aspect-square w-full max-w-[520px] object-contain drop-shadow-2xl" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {PETALS.map((p, i) => (
                <svg key={i} viewBox="0 0 20 24" className="petal" style={{ left: p.l, width: p.s, height: p.s * 1.2, color: p.c, '--d': p.d, '--delay': p.delay, '--x': p.x, '--r': p.r } as React.CSSProperties}>
                  <path d="M10 0C16 4 20 11 18 17C16 22 12 24 10 24S4 22 2 17C0 11 4 4 10 0Z" fill="currentColor" />
                  <path d="M10 3C9 9 9 16 10 22" stroke="#fff" strokeOpacity=".35" strokeWidth="1" fill="none" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container relative z-10 -mt-6 md:-mt-10">
        <div className="card grid grid-cols-2 px-1.5 py-1 md:grid-cols-4 md:px-2 md:py-4 lg:px-4 lg:py-5">
          {FEATURES.map(({ icon, title, text }, i) => (
            <div key={title}
              className={`flex flex-col items-center gap-2.5 border-blush-200 px-1 py-4 text-center md:py-1 lg:flex-row lg:justify-center lg:gap-3 lg:text-left
                ${i % 2 === 0 ? 'border-r' : ''} ${i === 1 ? 'md:border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''}`}>
              <IconTile icon={icon} size="sm" />
              <div className="leading-tight">
                <b className="block text-[13px] font-semibold md:text-sm">{title}</b>
                <span className="mt-1 block text-xs text-muted">{text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What we do: business categories */}
      <section className="container mt-16 md:mt-20 reveal">
        <h2 className="h-section">Everything Flowers, Under One Roof</h2>
        <p className="sub-section">Your neighbourhood flower shop, delivery partner, decorator and wholesale florist.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHAT_WE_DO.map(({ icon, img, title, text, href }) => (
            <Link key={title} href={href} className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="aspect-[16/10] overflow-hidden"><img src={img} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
              <div className="relative flex flex-1 flex-col px-5 pb-5">
                <span className="-mt-7 mb-3 inline-flex w-fit rounded-2xl bg-white p-1"><IconTile icon={icon} /></span>
                <h3 className="flex items-center justify-between font-semibold">{title}<ArrowRight size={16} className="text-brand opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" /></h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section className="container mt-16 md:mt-20 reveal">
        <h2 className="h-section">Shop by Occasion</h2>
        <p className="sub-section">Handpicked flowers for every moment that matters.</p>
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/shop?c=${encodeURIComponent(c)}`} className="group relative aspect-[3/4] w-40 shrink-0 snap-start overflow-hidden rounded-2xl md:w-52">
              <img src={OCCASION_IMG[c]} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 font-semibold text-white">{c}<ArrowRight size={16} className="ml-1 inline transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="container mt-16 md:mt-20 reveal">
        <div className="flex items-end justify-between gap-4">
          <div><h2 className="text-3xl font-bold md:text-4xl">Bestsellers</h2><p className="mt-2 text-sm text-muted md:text-base">Our most-loved bouquets this season.</p></div>
          <Link href="/shop" className="hidden items-center gap-1 text-sm font-semibold text-brand hover:underline sm:inline-flex">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {BESTSELLERS.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-6 text-center sm:hidden"><Link href="/shop" className="btn-outline">View all flowers</Link></div>
      </section>

      {/* How it works */}
      <section className="container mt-16 md:mt-20 reveal">
        <h2 className="h-section">How It Works</h2>
        <p className="sub-section">Ordering flowers takes less than a minute.</p>
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {STEPS.map(({ icon, title, text }, i) => (
            <li key={title} className="card relative p-6 pt-8 text-center">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-0.5 text-xs font-bold text-white">Step {i + 1}</span>
              <span className="mx-auto inline-flex"><IconTile icon={icon} size="lg" /></span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Services */}
      <section className="mt-16 bg-blush py-16 md:mt-20 md:py-20 reveal">
        <div className="container">
          <h2 className="h-section">Our Services</h2>
          <p className="sub-section">More than just flowers. We create beautiful floral experiences for your special moments.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((s) => (
              <Link key={s.title} href="/services" className="card group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="p-5"><h3 className="font-semibold">{s.title}</h3><p className="mt-1 text-sm text-muted">{s.text}</p></div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center"><Link href="/services" className="btn-outline">See all services <ArrowRight size={18} /></Link></div>
        </div>
      </section>

      {/* Decoration packages */}
      <section className="container mt-16 md:mt-20 reveal">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div><h2 className="text-3xl font-bold md:text-4xl">Decoration Packages</h2><p className="mt-2 text-sm text-muted md:text-base">Transparent pricing for our most-booked decorations.</p></div>
          <Link href="/shop?c=Decoration" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">All decorations <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <div key={p.slug} className="card group flex flex-col overflow-hidden">
              <Link href={`/shop/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-brand shadow-sm">{formatPrice(p.price)}</span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted">{p.description}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link href={`/shop/${p.slug}`} className="btn-outline !px-3 !py-2.5">Details</Link>
                  <a href={whatsappUrl(MSG.booking(p))} target="_blank" rel="noopener" className="btn-primary !px-3 !py-2.5">Book Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Faq />

      {/* CTA */}
      <section className="container mt-16 md:mt-20 reveal">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand to-brand-light px-6 py-12 text-center text-white md:px-12 md:py-16">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-white/10" />
          <h2 className="relative font-serif text-3xl font-bold md:text-4xl">Need flowers today?</h2>
          <p className="relative mx-auto mt-3 max-w-lg text-white/85">Message or call us. We&apos;re open 24 × 7 and deliver across {business.areas.slice(0, 4).join(', ')} & more.</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn bg-white text-brand hover:bg-blush-100"><MessageCircle size={18} />Order Now</a>
            <a href={`tel:${business.phone}`} className="btn border-2 border-white text-white hover:bg-white hover:text-brand"><Phone size={18} />Call {business.displayPhone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
