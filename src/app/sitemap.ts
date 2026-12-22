import type { MetadataRoute } from 'next';
import { business } from '@/config/business';
import { products } from '@/data/products';
import { guides } from '@/data/guides';
import { policies } from '@/data/policies';
import { areaSlug } from '@/components/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'weekly', images?: string[]) =>
    ({ url: `${business.siteUrl}${path}`, lastModified: now, changeFrequency, priority, ...(images ? { images: images.map((i) => `${business.siteUrl}${i}`) } : {}) });
  return [
    page('/', 1),
    page('/shop', 0.9),
    page('/services', 0.9),
    page('/corporate', 0.8, 'monthly'),
    page('/puja-flowers-subscription', 0.8, 'monthly'),
    page('/contact', 0.8, 'monthly'),
    page('/about', 0.6, 'monthly'),
    page('/guides', 0.6, 'monthly'),
    ...guides.map((g) => page(`/guides/${g.slug}`, 0.6, 'monthly', [g.image])),
    ...business.areas.map((a) => page(`/flower-delivery/${areaSlug(a)}`, 0.8, 'monthly')),
    ...products.map((p) => page(`/shop/${p.slug}`, 0.7, 'monthly', p.gallery)),
    ...Object.keys(policies).map((s) => page(`/policies/${s}`, 0.3, 'yearly')),
  ];
}
