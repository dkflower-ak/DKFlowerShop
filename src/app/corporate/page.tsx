import type { Metadata } from 'next';
import { Building2, Gift, PartyPopper, Hotel, Warehouse, Award, Check, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { WhatsAppForm } from '@/components/whatsapp-form';
import { business } from '@/config/business';

export const metadata: Metadata = {
  title: 'Corporate & Bulk Flower Orders | Wholesale Florist Delhi Cantt',
  description: 'Corporate gifting bouquets, office & hotel flowers, event decoration and wholesale loose flowers in bulk from DK Flower Shop, Delhi Cantt.',
  alternates: { canonical: '/corporate' },
};

const OFFER = [
  { icon: Building2, title: 'Office & Reception Flowers', text: 'Fresh arrangements for reception desks, cabins and meeting rooms, weekly or on demand.', img: 'purple-orchid-bouquet' },
  { icon: Gift, title: 'Corporate Gifting', text: 'Bouquets and orchid arrangements for clients, employees, Diwali and New Year gifting.', img: 'blue-orchid-white-rose' },
  { icon: PartyPopper, title: 'Events & Conferences', text: 'Stage, podium, entrance and table decoration for launches, seminars and parties.', img: 'entrance-door-decoration-2' },
  { icon: Award, title: 'Inaugurations', text: 'Standing sprays, ribbon-cutting garlands and floral welcome decor.', img: 'standing-rose-spray' },
  { icon: Hotel, title: 'Hotels & Restaurants', text: 'Lobby, table and room flowers with regular scheduled delivery.', img: 'white-elegance-bouquet' },
  { icon: Warehouse, title: 'Wholesale Loose Flowers', text: 'Roses, lilies, hydrangeas, marigold and more in bulk for decorators and resellers.', img: 'wholesale-hydrangea-pink' },
];

export default function CorporatePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blush-100 via-blush to-blush-200">
        <div className="container py-8 md:py-14">
          <Breadcrumbs items={[['Home', '/'], ['Corporate & Bulk Orders', '/corporate']]} />
          <div className="mt-6 max-w-2xl">
            <span className="pill bg-white">Corporate • Events • Wholesale</span>
            <h1 className="mt-4 font-serif text-3xl font-bold text-brand sm:text-4xl lg:text-5xl">Corporate & Bulk Flower Orders</h1>
            <p className="mt-4 text-muted">From weekly office flowers to large event decoration and wholesale supply, one reliable florist for all your business flower needs in Delhi Cantt and nearby.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#enquiry" className="btn-primary">Get a Quote</a>
              <a href={`tel:${business.phone}`} className="btn-outline"><Phone size={18} />Call {business.displayPhone}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-14 reveal">
        <h2 className="h-section">What We Offer</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OFFER.map(({ icon: Icon, title, text, img }) => (
            <div key={title} className="card overflow-hidden">
              <img src={`/images/shop/${img}.webp`} alt={title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <h3 className="flex items-center gap-2 font-semibold"><Icon size={18} className="text-brand" />{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr] reveal" id="enquiry">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Why businesses choose us</h2>
          <ul className="mt-6 space-y-3">
            {['Wholesale rates on bulk and recurring orders', 'Open 24 × 7: early-morning and late-night setups', 'Fresh flowers sourced daily', 'One dedicated point of contact', 'Scheduled weekly or monthly deliveries'].map((x) => (
              <li key={x} className="flex items-center gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blush-100 text-brand"><Check size={14} strokeWidth={3} /></span>{x}</li>
            ))}
          </ul>
        </div>
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-bold">Request a quote</h2>
          <p className="mt-1 text-sm text-muted">Tell us what you need and we will reply on WhatsApp.</p>
          <div className="mt-6">
            <WhatsAppForm title="🏢 Corporate / Bulk Enquiry" submit="Send Enquiry" fields={[
              { name: 'company', label: 'Company / organisation', required: true },
              { name: 'name', label: 'Contact person', required: true },
              { name: 'phone', label: 'Phone number', type: 'tel', required: true },
              { name: 'type', label: 'Requirement', type: 'select', options: ['Office flowers (recurring)', 'Corporate gifting', 'Event / conference decoration', 'Inauguration', 'Hotel / restaurant', 'Wholesale loose flowers', 'Other'] },
              { name: 'qty', label: 'Quantity / budget', placeholder: 'e.g. 50 bouquets, ₹25,000' },
              { name: 'date', label: 'Date required', type: 'date' },
              { name: 'details', label: 'Details', type: 'textarea', full: true, placeholder: 'Flowers, colours, venue, frequency…' },
            ]} />
          </div>
        </div>
      </section>
    </>
  );
}
