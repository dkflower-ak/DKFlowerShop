import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import { MSG, whatsappUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Flower Decoration Services | Car, Wedding, Room & Funeral',
  description: 'Car, wedding, room & funeral decoration, bridal bouquets, flower jewellery, custom bouquets and wholesale flowers in Delhi Cantt.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <section className="container py-6 md:py-10">
      <Breadcrumbs items={[['Home', '/'], ['Services', '/services']]} />
      <h1 className="h-section mt-6">Our Services</h1>
      <p className="sub-section">More than just flowers. We create beautiful floral experiences for your special moments.</p>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {services.map((s, i) => (
          <article key={s.title} className="card group flex flex-col overflow-hidden fade-up" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
            <div className="flex flex-1 flex-col p-3 text-center sm:p-5">
              <h2 className="text-sm font-semibold sm:text-base">{s.title}</h2>
              <p className="mt-1 hidden flex-1 text-sm text-muted sm:block">{s.text}</p>
              <div className="mt-3 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
                {s.href && <Link href={s.href} className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-brand sm:text-sm">View designs <ArrowRight size={14} /></Link>}
                <a href={whatsappUrl(MSG.service(s.title))} target="_blank" rel="noopener"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline sm:text-sm">
                  <MessageCircle size={15} />Enquire Now
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-14 rounded-3xl bg-blush p-8 text-center md:p-12">
        <h2 className="font-serif text-2xl font-bold text-brand md:text-3xl">Planning a wedding or event?</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">Share your date, venue and theme. We&apos;ll send ideas and a quote.</p>
        <a href={whatsappUrl(MSG.quote())} target="_blank" rel="noopener" className="btn-primary mt-6"><MessageCircle size={18} />Get a Free Quote</a>
      </div>
    </section>
  );
}
