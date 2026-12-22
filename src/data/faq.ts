import { business } from '@/config/business';

export const faqs = (area = 'Delhi Cantt') => [
  { q: `Do you offer same-day flower delivery in ${area}?`, a: `Yes. DK Flower Shop delivers fresh bouquets the same day in ${area} and nearby areas including ${business.areas.filter((a) => a !== area).slice(0, 4).join(', ')}. Message us or call ${business.displayPhone} to order.` },
  { q: 'How do I order flowers from DK Flower Shop?', a: 'Add products to your cart and tap “Place Order on WhatsApp”, or message us directly. We confirm availability, delivery time and payment with you on chat.' },
  { q: 'Do you do car, wedding and room decoration?', a: 'Yes. We design wedding mandap, stage, entrance and aisle decoration, wedding car decoration, romantic room decoration, mandir/puja decoration and funeral flower decoration.' },
  { q: 'Can I get a customised bouquet?', a: 'Absolutely. Tell us your colours, flowers, budget or even a name/initial and our florists will design a custom bouquet or arrangement for you.' },
  { q: 'Do you sell wholesale flowers?', a: 'Yes. We are a wholesale florist too, supplying loose flowers in bulk (roses, lilies, hydrangeas, marigold and more) for events, decorators and resellers.' },
  { q: 'What are your shop timings?', a: `We are open 24 × 7. Visit us at ${business.address}.` },
];
