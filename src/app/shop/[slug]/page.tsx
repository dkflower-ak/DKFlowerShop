import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { IconTile, IconFresh, IconDesign, IconDelivery } from '@/components/icons';
import { products, formatPrice, getProduct } from '@/data/products';
import { ProductCard, ProductGallery, BuyBox, Rating, ProductTabs, StickyBuyBar } from '@/components/product';
import { JsonLd, abs, breadcrumb, BUSINESS_ID } from '@/components/seo';

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: `${p.name}${p.price ? ` | ${formatPrice(p.price)}` : ''} | Flower Delivery Delhi Cantt`, description: `${p.description} Order ${p.name}${p.price ? ` at ${formatPrice(p.price)}` : ''} from DK Flower Shop with same-day delivery in Delhi Cantt.`, alternates: { canonical: `/shop/${p.slug}` }, openGraph: { url: `/shop/${p.slug}`, images: [p.image] } } : {};
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = [...products.filter((x) => x.slug !== p.slug && x.categories.some((c) => p.categories.includes(c))), ...products.filter((x) => x.slug !== p.slug)]
    .filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);

  return (
    <div className="container py-6 md:py-10">
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
        { '@type': 'Product', name: p.name, image: p.gallery.map((g) => abs(g)), description: p.description, sku: p.slug, category: p.categories[0], brand: { '@type': 'Brand', name: 'DK Flower Shop' },
          ...(p.rating && p.reviews ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviews } } : {}),
          ...(p.price ? { offers: { '@type': 'Offer', url: abs(`/shop/${p.slug}`), priceCurrency: 'INR', price: p.price, availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', seller: { '@id': BUSINESS_ID } } } : {}) },
        breadcrumb([['Home', '/'], ['Products', '/shop'], [p.name, `/shop/${p.slug}`]]),
      ] }} />
      <nav className="flex flex-wrap items-center gap-1 text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand">Home</Link><ChevronRight size={12} />
        <Link href="/shop" className="hover:text-brand">Products</Link><ChevronRight size={12} />
        <span className="text-ink">{p.name}</span>
      </nav>

      <section className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-14">
        <ProductGallery p={p} />
        <div className="fade-up">
          <div className="flex flex-wrap gap-2">{p.categories.map((c) => <Link key={c} href={`/shop?c=${encodeURIComponent(c)}`} className="pill hover:bg-blush-200">{c}</Link>)}</div>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl lg:text-4xl">{p.name}</h1>
          <div className="mt-2"><Rating p={p} size={16} /></div>
          <p className="mt-3 text-3xl font-bold text-brand">{formatPrice(p.price)}</p>
          <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
          <div className="my-6 grid grid-cols-3 gap-2 border-y border-blush-200 py-5 text-center text-xs text-muted">
            <span className="flex flex-col items-center gap-2"><IconTile icon={IconFresh} size="sm" />Fresh Flowers</span>
            <span className="flex flex-col items-center gap-2"><IconTile icon={IconDesign} size="sm" />Handcrafted</span>
            <span className="flex flex-col items-center gap-2"><IconTile icon={IconDelivery} size="sm" />Same-day Delivery</span>
          </div>
          <BuyBox p={p} />
        </div>
      </section>

      <ProductTabs p={p} />

      <section className="mt-12 md:mt-16">
        <h2 className="text-2xl font-bold md:text-3xl">You may also like</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {related.map((r) => <ProductCard key={r.slug} p={r} />)}
        </div>
      </section>
      <StickyBuyBar p={p} />
    </div>
  );
}
