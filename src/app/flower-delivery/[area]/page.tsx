import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MessageCircle, Phone, Truck, Clock, Flower2, ArrowRight } from 'lucide-react';
import { business } from '@/config/business';
import { getProduct, type Product } from '@/data/products';
import { services } from '@/data/services';
import { MSG, whatsappUrl } from '@/lib/whatsapp';
import { ProductCard } from '@/components/product';
import { Faq } from '@/components/faq';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd, areaSlug, breadcrumb, abs, BUSINESS_ID } from '@/components/seo';

type Props = { params: Promise<{ area: string }> };
const findArea = (slug: string) => business.areas.find((a) => areaSlug(a) === slug);
const PICKS = ['classic-red-rose-bouquet', 'pink-lily-rose-bouquet', 'sunflower-bouquet', 'heart-rose-bouquet'].map(getProduct).filter((p): p is Product => !!p);

export const generateStaticParams = () => business.areas.map((a) => ({ area: areaSlug(a) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = findArea((await params).area);
  if (!area) return {};
  const path = `/flower-delivery/${areaSlug(area)}`;
  return {
    title: `Flower Delivery in ${area} | Same Day Bouquets & Decoration`,
    description: `Order fresh flowers online with same-day delivery in ${area}, New Delhi. Rose bouquets, birthday & anniversary flowers, car, wedding & room decoration by DK Flower Shop. Call ${business.displayPhone}.`,
    alternates: { canonical: path },
    openGraph: { url: path },
  };
}

export default async function AreaPage({ params }: Props) {
  const area = findArea((await params).area);
  if (!area) notFound();
  const path = `/flower-delivery/${areaSlug(area)}`;
  const nearby = business.areas.filter((a) => a !== area);

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
        { '@type': 'Service', name: `Flower Delivery in ${area}`, serviceType: 'Flower Delivery', provider: { '@id': BUSINESS_ID }, areaServed: { '@type': 'Place', name: `${area}, New Delhi` }, url: abs(path) },
        breadcrumb([['Home', '/'], ['Flower Delivery', '/shop'], [area, path]]),
      ] }} />

      <section className="bg-gradient-to-br from-blush-100 via-blush to-blush-200">
        <div className="container py-8 text-center md:py-14">
          <Breadcrumbs schema={false} className="mb-6 justify-center" items={[['Home', '/'], ['Flower Delivery', '/shop'], [area, path]]} />
          <span className="pill bg-white">Same-day delivery • Open 24 × 7</span>
          <h1 className="mt-4 font-serif text-3xl font-bold text-brand sm:text-4xl lg:text-5xl">Flower Delivery in {area}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Looking for a florist near {area}? DK Flower Shop in Sadar Bazaar, Delhi Cantt delivers fresh rose bouquets, birthday and anniversary flowers,
            and handles car, wedding, room and funeral decoration across {area}: usually the same day.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappUrl(MSG.area(area))} target="_blank" rel="noopener" className="btn-primary"><MessageCircle size={18} />Order Now</a>
            <a href={`tel:${business.phone}`} className="btn-outline"><Phone size={18} />Call {business.displayPhone}</a>
          </div>
        </div>
      </section>

      <section className="container mt-12 grid gap-4 sm:grid-cols-3">
        {[[Truck, 'Same-day Delivery', `Fresh flowers delivered to your door in ${area}.`], [Flower2, 'Fresh Every Day', 'Handpicked blooms arranged by our florists.'], [Clock, 'Open 24 × 7', 'Order anytime: early morning or late night.']].map(([Icon, t, d]) => {
          const I = Icon as typeof Truck;
          return <div key={t as string} className="card flex gap-4 p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush-100 text-brand"><I size={20} /></span><div><h2 className="font-semibold">{t as string}</h2><p className="text-sm text-muted">{d as string}</p></div></div>;
        })}
      </section>

      <section className="container mt-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold md:text-3xl">Popular Flowers in {area}</h2>
          <Link href="/shop" className="hidden items-center gap-1 text-sm font-semibold text-brand hover:underline sm:inline-flex">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{PICKS.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>

      <section className="container mt-16">
        <h2 className="text-2xl font-bold md:text-3xl">Flower Decoration Services in {area}</h2>
        <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <li key={s.title}><Link href={s.href || '/services'} className="flex items-center gap-2 rounded-xl border border-blush-200 px-4 py-3 hover:border-brand hover:text-brand"><Flower2 size={16} className="text-brand" />{s.title} in {area}</Link></li>)}
        </ul>
      </section>

      <Faq area={area} />

      <section className="container mt-16 text-center">
        <h2 className="text-xl font-bold">We also deliver near {area}</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {nearby.map((a) => <Link key={a} href={`/flower-delivery/${areaSlug(a)}`} className="rounded-full border border-blush-200 px-4 py-2 text-sm hover:border-brand hover:text-brand">Flower delivery in {a}</Link>)}
        </div>
      </section>
    </>
  );
}
