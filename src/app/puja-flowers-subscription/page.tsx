import type { Metadata } from 'next';
import { Check, Flower2, CalendarClock, Truck, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { WhatsAppForm } from '@/components/whatsapp-form';
import { business } from '@/config/business';

export const metadata: Metadata = {
  title: 'Daily Puja Flowers Subscription | Fresh Flowers Delivered Daily',
  description: 'Fresh puja flowers delivered daily, alternate days or weekly to your home, temple or office in Delhi Cantt: marigold, roses, rajnigandha, garlands and more.',
  alternates: { canonical: '/puja-flowers-subscription' },
};

const PLANS = [
  { name: 'Daily', text: 'Fresh flowers every morning for your daily puja.', best: true },
  { name: 'Alternate Days', text: 'Fresh flowers every second day, ideal for smaller mandirs.' },
  { name: 'Weekly', text: 'A weekly basket for homes, offices and shops.' },
];
const INCLUDES = ['Marigold (genda) flowers & garlands', 'Fresh roses & loose petals', 'Rajnigandha (tuberose) stems', 'Seasonal flowers for festivals', 'Custom mala on request', 'Tulsi & leaves on request'];

export default function PujaSubscriptionPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blush-100 via-blush to-blush-200">
        <div className="container grid items-center gap-8 py-8 md:grid-cols-2 md:py-14">
          <div>
            <Breadcrumbs items={[['Home', '/'], ['Daily Puja Flowers', '/puja-flowers-subscription']]} />
            <span className="pill mt-6 bg-white">Home • Temple • Office</span>
            <h1 className="mt-4 font-serif text-3xl font-bold text-brand sm:text-4xl lg:text-5xl">Daily Puja Flowers Subscription</h1>
            <p className="mt-4 text-muted">Start every day with fresh, fragrant flowers for your mandir, delivered to your door early in the morning across Delhi Cantt and nearby areas.</p>
            <a href="#subscribe" className="btn-primary mt-7">Start My Subscription</a>
          </div>
          <img src="/images/shop/mandir-puja-decoration.webp" alt="Mandir decorated with fresh marigold and rose flowers" className="aspect-square w-full rounded-3xl object-cover shadow-card md:max-w-md md:justify-self-end" />
        </div>
      </section>

      <section className="container mt-14 reveal">
        <h2 className="h-section">Choose Your Plan</h2>
        <p className="sub-section">Pause, change or cancel anytime. Price depends on the flowers and quantity you choose.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.name} className={`card relative p-6 text-center ${p.best ? 'border-2 border-brand' : ''}`}>
              {p.best && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-0.5 text-xs font-bold text-white">Most chosen</span>}
              <CalendarClock size={28} className="mx-auto text-brand" />
              <h3 className="mt-3 text-xl font-bold">{p.name}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
              <a href="#subscribe" className={`${p.best ? 'btn-primary' : 'btn-outline'} mt-5 w-full`}>Get a Quote</a>
            </div>
          ))}
        </div>
      </section>

      <section className="container mt-16 grid gap-8 lg:grid-cols-2 reveal">
        <div className="card p-6 md:p-8">
          <h2 className="flex items-center gap-2 text-xl font-bold"><Flower2 className="text-brand" />What you can get</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {INCLUDES.map((x) => <li key={x} className="flex items-start gap-2 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-brand" />{x}</li>)}
          </ul>
        </div>
        <div className="card p-6 md:p-8">
          <h2 className="flex items-center gap-2 text-xl font-bold"><Sparkles className="text-brand" />How it works</h2>
          <ol className="mt-5 space-y-4 text-sm">
            {[['Tell us your needs', 'Share your address, plan and preferred flowers.'], ['We confirm the details', 'We send the price and start date.'], ['Fresh flowers arrive', 'Delivered early every morning before puja time.']].map(([t, d], i) => (
              <li key={t} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span><span><b>{t}</b><br /><span className="text-muted">{d}</span></span></li>
            ))}
          </ol>
          <p className="mt-5 flex items-center gap-2 text-xs text-muted"><Truck size={14} className="text-brand" />Delivering across {business.areas.slice(0, 5).join(', ')} & more.</p>
        </div>
      </section>

      <section id="subscribe" className="container mt-16 reveal">
        <div className="card mx-auto max-w-3xl p-6 md:p-10">
          <h2 className="text-center text-2xl font-bold">Start your subscription</h2>
          <p className="mt-2 text-center text-sm text-muted">Fill this in and we’ll confirm everything on WhatsApp.</p>
          <div className="mt-6">
            <WhatsAppForm title="🪔 Puja Flowers Subscription" submit="Subscribe" fields={[
              { name: 'name', label: 'Your name', required: true },
              { name: 'phone', label: 'Phone number', type: 'tel', required: true },
              { name: 'plan', label: 'Plan', type: 'select', options: PLANS.map((p) => p.name) },
              { name: 'start', label: 'Start date', type: 'date' },
              { name: 'area', label: 'Area', type: 'select', options: [...business.areas, 'Other'] },
              { name: 'time', label: 'Preferred delivery time', type: 'select', options: ['6 to 7 AM', '7 to 8 AM', '8 to 9 AM'] },
              { name: 'address', label: 'Full address', type: 'textarea', required: true, full: true },
              { name: 'flowers', label: 'Flower preferences', full: true, placeholder: 'e.g. marigold mala + roses, no lilies' },
            ]} />
          </div>
        </div>
      </section>
    </>
  );
}
