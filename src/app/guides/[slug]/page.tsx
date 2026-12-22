import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { guides, getGuide } from '@/data/guides';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Prose } from '@/components/prose';
import { JsonLd, abs, BUSINESS_ID } from '@/components/seo';
import { whatsappUrl } from '@/lib/whatsapp';

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { type: 'article', images: [g.image] } } : {};
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug);
  return (
    <article className="container py-8 md:py-12">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, image: abs(g.image), datePublished: g.date, dateModified: g.date, author: { '@id': BUSINESS_ID }, publisher: { '@id': BUSINESS_ID }, mainEntityOfPage: abs(`/guides/${g.slug}`) }} />
      <Breadcrumbs items={[['Home', '/'], ['Flower Guides', '/guides'], [g.title, `/guides/${g.slug}`]]} />
      <div className="mx-auto mt-6 max-w-3xl">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">{g.title}</h1>
        <p className="mt-3 text-muted">{g.description}</p>
        <img src={g.image} alt={g.title} className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover shadow-card" />
        <div className="mt-8"><Prose blocks={g.blocks} /></div>
        <div className="mt-10 flex flex-col gap-3 rounded-3xl bg-blush p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold">Ready to order? We deliver the same day in Delhi Cantt.</p>
          <div className="flex shrink-0 gap-2">
            <Link href={g.related} className="btn-outline !px-4 !py-2.5">Shop now</Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-primary !px-4 !py-2.5"><MessageCircle size={16} />Message Us</a>
          </div>
        </div>
        <h2 className="mt-12 text-xl font-bold">More guides</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {others.map((o) => <Link key={o.slug} href={`/guides/${o.slug}`} className="card flex items-center justify-between gap-3 p-4 text-sm font-semibold hover:text-brand">{o.title}<ArrowRight size={16} className="shrink-0" /></Link>)}
        </div>
      </div>
    </article>
  );
}
