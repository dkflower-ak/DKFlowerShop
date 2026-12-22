import { business } from '@/config/business';
import { formatPrice, type Product } from '@/data/products';

/**
 * Every WhatsApp message the website sends, in one place.
 * *text* shows as bold in WhatsApp. Lines ending in ":* " are blanks: the WhatsApp popup (components/wa-prompt.tsx) asks for them before opening WhatsApp.
 */
const HI = 'Hello DK Flower Shop 👋';
const link = (slug: string) => `${business.siteUrl}/shop/${slug}`;
/** Joins lines; null/false lines are dropped, '' stays as a blank line. */
const lines = (...l: (string | null | false | undefined)[]) => l.filter((x): x is string => typeof x === 'string').join('\n');

export type OrderMessage = {
  id: string; items: { name: string; qty: number; amount: number }[]; total: number;
  date: string; time: string; area: string; address: string;
  sender: string; recipient: string; card: string; note: string;
};

export const MSG = {
  /** General "Order on WhatsApp" buttons (header, floating button, home, footer). */
  general: () => lines(HI, "I'd like to order flowers.", '', '*Name:* ', '*Looking for:* ', '*Delivery date:* ', '*Delivery area:* '),

  /** Product page / card: order (has a price) or ask price (no price). */
  product: (p: Product, qty = 1) => p.price
    ? lines(HI, "I'd like to order:", '', `*Product:* ${p.name}`, `*Price:* ${formatPrice(p.price)}`, `*Quantity:* ${qty}`, `*Link:* ${link(p.slug)}`, '', '*Name:* ', '*Delivery date:* ', '*Delivery area:* ', '', 'Please confirm availability. Thank you!')
    : lines(HI, 'Please share the price for:', '', `*Product:* ${p.name}`, `*Quantity:* ${qty}`, `*Link:* ${link(p.slug)}`, '', '*Name:* ', '*Delivery date:* ', '*Delivery area:* '),

  /** Home page decoration packages "Book Now". */
  booking: (p: Product) => lines(HI, "I'd like to book a decoration:", '', `*Package:* ${p.name}${p.price ? ` (${formatPrice(p.price)})` : ''}`, `*Link:* ${link(p.slug)}`, '', '*Name:* ', '*Event date:* ', '*Event time:* ', '*Venue / area:* '),

  /** Services page: one service. */
  service: (title: string) => lines(HI, `I'd like to know more about *${title}*.`, '', '*Name:* ', '*Date needed:* ', '*Area:* ', '*Details:* '),

  /** Services page: decoration quote. */
  quote: () => lines(HI, "I'd like a quote for flower decoration.", '', '*Name:* ', '*Occasion:* ', '*Event date:* ', '*Venue / area:* ', '*Theme / colours:* ', '*Approx. budget:* '),

  /** Delivery area pages. */
  area: (area: string) => lines(HI, `I need flower delivery in *${area}*.`, '', '*Name:* ', '*Looking for:* ', '*Delivery date:* '),

  /** Policy pages. */
  policy: () => lines(HI, 'I have a question about your policies:', ''),

  /** Quick Help: a question the customer typed. */
  question: (text: string) => lines(HI, text.trim()),

  /** Quick Help: change, cancel or report a problem with an order already placed. */
  orderHelp: () => lines(HI, 'I need help with an order I placed.', '', '*Order ID:* ', '*Name:* '),

  /** Contact / corporate / subscription forms: title + filled fields. */
  form: (title: string, fields: [string, string][]) => lines(`*${title}*`, '', ...fields.filter(([, v]) => v).map(([k, v]) => `*${k}:* ${v}`)),

  /** Cart checkout. */
  order: (o: OrderMessage) => lines(
    `🧾 *New Order | ${o.id}*`, '',
    '*Items*', ...o.items.map((x, i) => `${i + 1}. ${x.name} × ${x.qty} = ${formatPrice(x.amount)}`),
    `*Items total:* ${formatPrice(o.total)}`, '*Delivery charge:* to be confirmed', '',
    '*Delivery*', `Date: ${o.date}`, o.time && `Preferred time: ${o.time}`, `Area: ${o.area}`, `Address: ${o.address}`, '',
    `*Sender:* ${o.sender}`, o.recipient && `*Recipient:* ${o.recipient}`, o.card && `*Card message:* "${o.card}"`, o.note && `*Note:* ${o.note}`, '',
    'Please confirm and share payment details.'),
};

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${business.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message ?? MSG.general())}`;
