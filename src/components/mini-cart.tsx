'use client';
import Link from 'next/link';
import { useCallback } from 'react';
import { X, Trash2, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import { useStore } from './store';
import { ProductImg, Stepper } from './product';
import { SameDayCountdown } from './countdown';
import { useEscape, useLockBody } from './hooks';
import { formatPrice } from '@/data/products';

/** Slide-in cart panel opened from the header cart icon. */
export function MiniCart() {
  const { cart, cartOpen, setCartOpen, setQty, remove, total, count } = useStore();
  const close = useCallback(() => setCartOpen(false), [setCartOpen]);
  useLockBody(cartOpen);
  useEscape(cartOpen, close);

  return (
    <div className={`fixed inset-0 z-[70] overflow-hidden ${cartOpen ? '' : 'pointer-events-none invisible'}`} aria-hidden={!cartOpen}>
      <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${cartOpen ? 'opacity-100' : 'opacity-0'}`} onClick={close} />
      <aside role="dialog" aria-modal="true" aria-label="Shopping cart" className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-blush-200 px-5 py-4">
          <h2 className="text-lg font-bold">Your Cart <span className="text-sm font-normal text-muted">({count} {count === 1 ? 'item' : 'items'})</span></h2>
          <button className="icon-btn" aria-label="Close cart" onClick={close}><X size={22} /></button>
        </div>

        {cart.length ? (
          <>
            <div className="flex items-center gap-2 bg-blush px-5 py-2.5 text-xs"><Truck size={15} className="shrink-0 text-brand" /><SameDayCountdown /></div>
            <ul className="flex-1 divide-y divide-blush-200 overflow-y-auto px-5">
              {cart.map(({ product: p, quantity }) => (
                <li key={p.slug} className="flex gap-3 py-4">
                  <Link href={`/shop/${p.slug}`} onClick={close} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-blush"><ProductImg src={p.image} alt={p.name} /></Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/shop/${p.slug}`} onClick={close} className="line-clamp-2 text-sm font-semibold hover:text-brand">{p.name}</Link>
                      <button aria-label={`Remove ${p.name}`} onClick={() => remove(p.slug)} className="p-1 text-muted transition hover:text-brand"><Trash2 size={16} /></button>
                    </div>
                    <span className="text-xs text-muted">{formatPrice(p.price)} each</span>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <div className="w-28"><Stepper size="sm" value={quantity} onChange={(n) => setQty(p.slug, n)} /></div>
                      <b className="text-sm">{formatPrice(p.price * quantity)}</b>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-blush-200 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="flex items-center justify-between text-base font-bold"><span>Subtotal</span><span className="text-brand">{formatPrice(total)}</span></div>
              <p className="mt-1 text-xs text-muted">Delivery date, time & charges are chosen at checkout.</p>
              <Link href="/cart" onClick={close} className="btn-primary mt-4 w-full !py-3.5">Checkout <ArrowRight size={18} /></Link>
              <button onClick={close} className="mt-2 w-full py-2 text-sm font-semibold text-muted hover:text-brand">Continue shopping</button>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-blush-100 text-brand"><ShoppingBag size={28} /></span>
            <p className="mt-5 text-lg font-semibold">Your cart is empty</p>
            <p className="mt-1 text-sm text-muted">Add some fresh flowers to brighten someone’s day.</p>
            <Link href="/shop" onClick={close} className="btn-primary mt-6">Explore Flowers</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
