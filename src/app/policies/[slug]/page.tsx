import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { policies } from '@/data/policies';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Prose } from '@/components/prose';
import { business } from '@/config/business';
import { MSG, whatsappUrl } from '@/lib/whatsapp';

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => Object.keys(policies).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const p = policies[slug];
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/policies/${slug}` } } : {};
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params; const p = policies[slug];
  if (!p) notFound();
  return (
    <section className="container py-8 md:py-12">
      <Breadcrumbs items={[['Home', '/'], [p.title, `/policies/${slug}`]]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_280px]">
        <article>
          <h1 className="text-3xl font-bold md:text-4xl">{p.title}</h1>
          <p className="mt-2 text-sm text-muted">Last updated: {p.updated}</p>
          <div className="mt-6"><Prose blocks={p.blocks} /></div>
        </article>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <nav className="card p-4" aria-label="Policies">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted">Policies</p>
            {Object.entries(policies).map(([s, x]) => (
              <Link key={s} href={`/policies/${s}`} className={`block rounded-lg px-3 py-2 text-sm ${s === slug ? 'bg-blush-100 font-semibold text-brand' : 'hover:bg-blush'}`}>{x.title}</Link>
            ))}
          </nav>
          <div className="rounded-2xl bg-blush p-5 text-sm">
            <p className="font-semibold">Have a question?</p>
            <p className="mt-1 text-muted">We’re happy to help. Call {business.displayPhone} or message us.</p>
            <a href={whatsappUrl(MSG.policy())} target="_blank" rel="noopener" className="btn-primary mt-4 w-full !py-2.5"><MessageCircle size={16} />Message Us</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
