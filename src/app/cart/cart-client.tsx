'use client';
import Link from 'next/link';
import { useEffect, useState, type ChangeEvent } from 'react';
import { Trash2, ShoppingBag, MessageCircle, ArrowLeft, CheckCircle2, Truck, CalendarDays, MapPin, User, Gift } from 'lucide-react';
import { useStore } from '@/components/store';
import { ProductImg, Stepper } from '@/components/product';
import { SameDayCountdown } from '@/components/countdown';
import { formatPrice } from '@/data/products';
import { business } from '@/config/business';
import { MSG, whatsappUrl } from '@/lib/whatsapp';
import { MOBILE, NAME, cleanMobile } from '@/lib/validate';
import { isoDate, istNow, orderId, prettyDate } from '@/lib/time';

const KEY = 'dk-customer';
type Details = { name: string; phone: string; recipient: string; recipientPhone: string; area: string; address: string; date: string; slot: string; message: string; note: string };
const EMPTY: Details = { name: '', phone: '', recipient: '', recipientPhone: '', area: business.areas[0], address: '', date: '', slot: '', message: '', note: '' };
const SAVED: (keyof Details)[] = ['name', 'phone', 'area', 'address'];

function Section({ icon: Icon, title, children }: { icon: typeof Truck; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="card p-5 md:p-6">
      <legend className="sr-only">{title}</legend>
      <h2 className="mb-4 flex items-center gap-2 font-bold"><span className="grid h-8 w-8 place-items-center rounded-full bg-blush-100 text-brand"><Icon size={16} /></span>{title}</h2>
      {children}
    </fieldset>
  );
}
const Label = ({ text, optional, children }: { text: string; optional?: boolean; children: React.ReactNode }) => (
  <label className="block text-sm font-medium">{text}{optional ? <span className="font-normal text-muted"> (optional)</span> : <span className="text-brand"> *</span>}<div className="mt-1.5">{children}</div></label>
);

export function CartClient() {
  const { cart, total, count, ready, setQty, remove, clear } = useStore();
  const [d, setD] = useState<Details>(EMPTY);
  const [today, setToday] = useState('');
  const [done, setDone] = useState<{ id: string; url: string; total: number } | null>(null);

  useEffect(() => {
    const now = istNow();
    setToday(isoDate(now));
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}') as Partial<Details>;
      setD((x) => ({ ...x, ...Object.fromEntries(SAVED.filter((k) => typeof s[k] === 'string' && s[k]).map((k) => [k, s[k]])), date: isoDate(now) }));
    } catch {}
  }, []);

  const set = (k: keyof Details) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setD((x) => ({ ...x, [k]: e.target.value }));

  if (done) return (
    <div className="card mx-auto mt-8 max-w-lg p-8 text-center fade-up">
      <CheckCircle2 size={56} className="mx-auto text-green-600" />
      <h2 className="mt-4 text-2xl font-bold">Order sent!</h2>
      <p className="mt-2 text-muted">Your order ID is <b className="text-ink">{done.id}</b> ({formatPrice(done.total)}). We’ll confirm availability, delivery and payment with you shortly.</p>
      <div className="mt-6 grid gap-3">
        <a href={done.url} target="_blank" rel="noopener" className="btn-wa"><MessageCircle size={18} />WhatsApp didn’t open? Tap here</a>
        <Link href="/shop" className="btn-outline">Continue shopping</Link>
      </div>
    </div>
  );
  if (!ready) return <div className="h-64" />;
  if (!cart.length) return (
    <div className="mx-auto mt-10 max-w-md rounded-3xl bg-blush p-10 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-brand shadow-card"><ShoppingBag size={28} /></span>
      <p className="mt-5 text-lg font-semibold">Your cart is empty</p>
      <p className="mt-1 text-sm text-muted">Add some fresh flowers to brighten someone’s day.</p>
      <Link href="/shop" className="btn-primary mt-6">Explore Flowers</Link>
    </div>
  );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const id = orderId();
    const url = whatsappUrl(MSG.order({
      id, total, items: cart.map((l) => ({ name: l.product.name, qty: l.quantity, amount: l.product.price * l.quantity })),
      date: prettyDate(d.date), time: d.slot.trim(), area: d.area, address: d.address.trim(),
      sender: `${d.name} (+91 ${d.phone})`,
      recipient: d.recipient ? `${d.recipient}${d.recipientPhone ? ` (+91 ${d.recipientPhone})` : ''}` : '',
      card: d.message.trim(), note: d.note.trim(),
    }));
    try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(SAVED.map((k) => [k, d[k]])))); } catch {}
    window.open(url, '_blank', 'noopener');
    setDone({ id, url, total });
    clear();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const phone = (k: 'phone' | 'recipientPhone', required: boolean) => (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted">+91</span>
      <input value={d[k]} onChange={(e) => setD((x) => ({ ...x, [k]: cleanMobile(e.target.value) }))} required={required}
        type="tel" inputMode={MOBILE.inputMode} pattern={MOBILE.pattern} title={MOBILE.title} placeholder="10-digit number" autoComplete={k === 'phone' ? 'tel-national' : 'off'} className="input pl-12" />
    </div>
  );

  return (
    <form onSubmit={submit} className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-8">
      <div className="space-y-6">
        {/* Items */}
        <div className="card divide-y divide-blush-200">
          {cart.map(({ product: p, quantity }) => (
            <div key={p.slug} className="flex gap-4 p-4">
              <Link href={`/shop/${p.slug}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-blush sm:h-24 sm:w-24"><ProductImg src={p.image} alt={p.name} position={p.position} /></Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/shop/${p.slug}`} className="font-semibold hover:text-brand">{p.name}</Link>
                  <button type="button" aria-label={`Remove ${p.name}`} onClick={() => remove(p.slug)} className="p-1 text-muted transition hover:text-brand"><Trash2 size={18} /></button>
                </div>
                <span className="text-sm text-muted">{formatPrice(p.price)} each</span>
                <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                  <div className="w-28"><Stepper size="sm" value={quantity} onChange={(n) => setQty(p.slug, n)} /></div>
                  <b>{formatPrice(p.price * quantity)}</b>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-sm">
          <Link href="/shop" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"><ArrowLeft size={16} />Continue shopping</Link>
          <button type="button" onClick={clear} className="text-muted hover:text-brand">Clear cart</button>
        </div>

        <Section icon={CalendarDays} title="Delivery Date & Time">
          <div className="grid gap-4 sm:grid-cols-2">
            <Label text="Delivery date"><input type="date" required value={d.date} min={today} title="Choose today or a later date" onChange={set('date')} className="input" /></Label>
            <Label text="Preferred time" optional><input value={d.slot} onChange={set('slot')} maxLength={60} placeholder="e.g. Morning or before 5 PM" className="input" /></Label>
          </div>
          <p className="mt-3 rounded-xl bg-blush px-4 py-2.5 text-xs text-ink"><SameDayCountdown /></p>
        </Section>

        <Section icon={MapPin} title="Delivery Address">
          <div className="grid gap-4 sm:grid-cols-2">
            <Label text="Area"><select value={d.area} onChange={set('area')} className="input">{[...business.areas, 'Other (nearby area)'].map((a) => <option key={a}>{a}</option>)}</select></Label>
            <div className="sm:col-span-2"><Label text="Full address"><textarea value={d.address} onChange={set('address')} required minLength={10} maxLength={300} rows={2} placeholder="House no., street, landmark" autoComplete="street-address" className="input" /></Label></div>
          </div>
        </Section>

        <Section icon={User} title="Your Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Label text="Your name"><input value={d.name} onChange={set('name')} required {...NAME} autoComplete="name" placeholder="Full name" className="input" /></Label>
            <Label text="Your phone">{phone('phone', true)}</Label>
            <Label text="Recipient name" optional><input value={d.recipient} onChange={set('recipient')} {...NAME} placeholder="If sending as a gift" className="input" /></Label>
            <Label text="Recipient phone" optional>{phone('recipientPhone', false)}</Label>
          </div>
          <p className="mt-3 text-xs text-muted">Your name, phone and address are saved on this device for faster checkout next time.</p>
        </Section>

        <Section icon={Gift} title="Gift Message">
          <Label text="Message for the card" optional>
            <textarea value={d.message} onChange={set('message')} maxLength={200} rows={3} placeholder="e.g. Happy Birthday Maa! Love you always ❤️" className="input" />
          </Label>
          <p className="mt-1 text-right text-xs text-muted">{d.message.length}/200</p>
          <Label text="Special instructions" optional><input value={d.note} onChange={set('note')} maxLength={200} placeholder="e.g. Call before delivery, keep it a surprise" className="input" /></Label>
        </Section>
      </div>

      {/* Summary */}
      <aside className="card h-fit p-5 md:p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold">Order Summary</h2>
        <div className="mt-4 space-y-2 border-b border-blush-200 pb-4 text-sm">
          <div className="flex justify-between"><span className="text-muted">Items ({count})</span><span>{formatPrice(total)}</span></div>
          <div className="flex justify-between"><span className="text-muted">Delivery</span><span className="text-right text-muted">To be confirmed</span></div>
          {d.date && <div className="flex justify-between"><span className="text-muted">Date</span><span>{prettyDate(d.date)}</span></div>}
        </div>
        <div className="mt-4 flex justify-between text-lg font-bold"><span>Total</span><span className="text-brand">{formatPrice(total)}</span></div>
        <button className="btn-primary mt-5 w-full !py-3.5"><MessageCircle size={18} />Place Order on WhatsApp</button>
        <p className="mt-3 text-center text-xs text-muted">Payment details are shared after we confirm your order. Need help? Call <a href={`tel:${business.phone}`} className="font-semibold text-brand">{business.displayPhone}</a></p>
      </aside>
    </form>
  );
}
