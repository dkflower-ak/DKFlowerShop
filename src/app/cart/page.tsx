import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CartClient } from './cart-client';

export const metadata: Metadata = { title: 'Your Cart', robots: { index: false }, alternates: { canonical: '/cart' } };

export default function CartPage() {
  return (
    <section className="container py-6 md:py-10">
      <Breadcrumbs items={[['Home', '/'], ['Cart', '/cart']]} />
      <h1 className="h-section mt-6">Your Cart</h1>
      <CartClient />
    </section>
  );
}
