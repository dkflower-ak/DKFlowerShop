import type {MetadataRoute} from 'next';import {business} from '@/config/business';import {products} from '@/data/products';
export const dynamic = 'force-static';
export default function sitemap():MetadataRoute.Sitemap{return ['','/shop','/services','/about','/contact','/cart',...products.map(p=>`/shop/${p.slug}`)].map(path=>({url:`${business.siteUrl}${path||'/'}`,lastModified:new Date(),changeFrequency:path===''?'weekly':'monthly',priority:path===''?1:.7}))}
