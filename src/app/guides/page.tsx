import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { guides } from '@/data/guides';
import { Breadcrumbs } from '@/components/breadcrumbs';

export const metadata: Metadata = {
  title: 'Flower Guides | Tips, Meanings & Decoration Costs',
  description: 'Helpful flower guides from DK Flower Shop: flower meanings, sympathy flower etiquette and wedding decoration costs in Delhi.',
  alternates: { canonical: '/guides' },
};

export default function GuidesPage() {
  return (
    <section className="container py-8 md:py-12">
      <Breadcrumbs items={[['Home', '/'], ['Flower Guides', '/guides']]} />
      <h1 className="h-section mt-6">Flower Guides</h1>
      <p className="sub-section">Tips and advice from our florists to help you choose the perfect flowers.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="card group flex flex-col overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden"><img src={g.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="font-semibold leading-snug group-hover:text-brand">{g.title}</h2>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">{g.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">Read guide <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
