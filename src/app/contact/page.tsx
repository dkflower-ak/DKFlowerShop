import type { Metadata } from 'next';
import { Phone, MapPin, Clock, Truck, ExternalLink, Navigation } from 'lucide-react';
import { CopyButton } from '@/components/copy-button';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { business } from '@/config/business';
import { EnquiryForm } from './enquiry-form';

export const metadata: Metadata = {
  title: 'Contact | Florist in Sadar Bazaar, Delhi Cantt',
  description: `Call or WhatsApp DK Flower Shop on ${business.displayPhone}. Visit us in Sadar Bazaar, Delhi Cantonment. Open 24×7.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const info = [
    { icon: Phone, title: 'Call / WhatsApp', body: <a href={`tel:${business.phone}`} className="text-lg font-bold hover:text-brand">{business.displayPhone}</a> },
    { icon: MapPin, title: 'Visit Our Shop', body: <>
      <a href={business.map} target="_blank" rel="noopener" className="hover:text-brand">{business.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</a>
      <span className="mt-3 flex flex-wrap gap-2">
        <a href={business.directions} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark"><Navigation size={14} />Get Directions</a>
        <CopyButton text={business.address} />
      </span>
    </> },
    { icon: Clock, title: 'Opening Hours', body: <span className="flex flex-wrap items-center gap-2"><span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" /></span><b className="text-green-700">Open now</b>: 24 × 7, every day of the year.</span> },
    { icon: Truck, title: 'Delivery Areas', body: business.areas.join(', ') + '.' },
  ];
  return (
    <section className="container py-6 md:py-10">
      <Breadcrumbs items={[['Home', '/'], ['Contact', '/contact']]} />
      <h1 className="h-section mt-6">Get in Touch</h1>
      <p className="sub-section">We&apos;re always here to help with your flower orders, custom requests and event decorations.</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="grid gap-4">
          {info.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card flex gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush-100 text-brand"><Icon size={20} /></span>
              <div className="text-sm leading-relaxed text-muted"><h2 className="mb-1 font-semibold text-ink">{title}</h2>{body}</div>
            </div>
          ))}
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-blush-200 bg-blush shadow-card">
          <iframe src={business.mapEmbed} title="DK Flower Shop location on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
          <a href={business.map} target="_blank" rel="noopener" className="btn absolute bottom-4 right-4 bg-white !px-4 !py-2 text-xs text-ink shadow-lg hover:text-brand">View on Google Maps <ExternalLink size={14} /></a>
        </div>
      </div>

      <div className="card mx-auto mt-10 max-w-3xl p-6 md:p-10">
        <h2 className="text-center text-2xl font-bold">Send us an enquiry</h2>
        <p className="mt-2 text-center text-sm text-muted">Fill this in and we&apos;ll reply on WhatsApp.</p>
        <EnquiryForm />
      </div>
    </section>
  );
}
