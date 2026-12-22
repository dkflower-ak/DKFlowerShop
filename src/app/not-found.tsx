import Link from 'next/link';
import { LogoMark } from '@/components/logo';

export default function NotFound() {
  return (
    <section className="container py-20 text-center">
      <LogoMark className="mx-auto h-16 w-auto text-brand" />
      <h1 className="mt-6 text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">This page may have moved, but our flowers are still fresh!</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">Go to Home</Link>
        <Link href="/shop" className="btn-outline">Browse Flowers</Link>
      </div>
    </section>
  );
}
