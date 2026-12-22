import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Suspense } from 'react';
import { ShopClient } from './shop-client';

export const metadata: Metadata = {
  title: 'Buy Flowers & Bouquets Online | Delivery in Delhi Cantt',
  description: 'Shop 60+ fresh flower bouquets online: roses, lilies, orchids, birthday & anniversary flowers and decoration packages with same-day delivery in Delhi Cantt.',
  alternates: { canonical: '/shop' },
};

export default function ShopPage() {
  return (
    <section className="container py-6 md:py-10">
      <Breadcrumbs items={[['Home', '/'], ['Products', '/shop']]} />
      <h1 className="h-section mt-6">Our Flower Collection</h1>
      <p className="sub-section">Explore fresh flowers, beautiful bouquets and customised arrangements for every special occasion.</p>
      <Suspense fallback={<div className="h-96" />}><ShopClient /></Suspense>
    </section>
  );
}
