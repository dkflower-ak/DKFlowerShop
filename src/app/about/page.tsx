import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { business } from '@/config/business';
import { LogoMark } from '@/components/logo';

export const metadata: Metadata = {
  title: 'About Us | Your Local Florist in Delhi Cantt',
  description: 'DK Flower Shop is a trusted local florist in Sadar Bazaar, Delhi Cantonment, offering fresh flowers, bouquets and floral decor.',
  alternates: { canonical: '/about' },
};

const POINTS = ['Fresh and high-quality flowers', 'Customised bouquets & flower jewellery', 'Wedding, car, room & event decoration', 'Funeral flowers & decoration', 'Wholesale flowers for events & resellers', 'Same-day delivery in nearby areas', '24 × 7 customer support'];

export default function AboutPage() {
  return (
    <section className="container py-6 md:py-10">
      <Breadcrumbs items={[['Home', '/'], ['About', '/about']]} className="mb-8" />
      <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img src="/images/shop/wedding-mandap-decoration.webp" alt="Fresh flower display at DK Flower Shop" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl">
            <LogoMark className="h-9 w-auto text-brand" />
            <span className="text-sm leading-tight"><b className="block font-serif text-brand">DK Flower Shop</b><span className="text-xs text-muted">Sadar Bazaar, Delhi Cantt</span></span>
          </div>
        </div>
        <div className="fade-up">
          <span className="pill">About DK Flower Shop</span>
          <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">Your Local Florist<br />in Delhi Cantt</h1>
          <p className="mt-4 leading-relaxed text-muted">
            DK Flower Shop is a trusted florist in Sadar Bazaar, Delhi Cantonment, offering fresh flowers, customised bouquets and complete floral solutions for every occasion, from birthdays and anniversaries to weddings and grand events.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">{business.categories.map((c) => <span key={c} className="rounded-full border border-blush-200 px-3 py-1 text-xs font-medium">{c}</span>)}</div>
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm md:text-base">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blush-100 text-brand"><Check size={14} strokeWidth={3} /></span>{p}
              </li>
            ))}
          </ul>
          <div className="card mt-8 grid grid-cols-3 divide-x divide-blush-200 py-5 text-center">
            {business.stats.map((s) => (
              <div key={s.label} className="px-2"><b className="block font-serif text-2xl text-brand md:text-3xl">{s.value}</b><span className="text-xs text-muted md:text-sm">{s.label}</span></div>
            ))}
          </div>
          <Link href="/shop" className="btn-primary mt-8">Explore Our Flowers <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}
