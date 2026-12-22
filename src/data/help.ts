import { business } from '@/config/business';
import { faqs } from '@/data/faq';
import { policies } from '@/data/policies';
import { formatPrice, type Product } from '@/data/products';
import { MSG } from '@/lib/whatsapp';

/**
 * Quick Help answers. Every answer is read from the site's own FAQ and policy text,
 * so the widget never says anything the rest of the site doesn't. Edit those files, not this one.
 */
export type HelpAction =
  | { kind: 'chat'; msg: string; label?: string }
  | { kind: 'call' }
  | { kind: 'map' }
  | { kind: 'link'; href: string; label: string };
export type HelpTopic = { id: string; label: string; keys: string[]; answer: string[]; actions: HelpAction[] };

const text = (p?: string | string[]) => (Array.isArray(p) ? p.join(' ') : p ?? '');
const pol = (doc: string, h: string) => text(policies[doc]?.blocks.find((b) => b.h === h)?.p);
const polItem = (doc: string, h: string, i: number) => policies[doc]?.blocks.find((b) => b.h === h)?.list?.[i] ?? '';
const faq = (q: string) => faqs().find((f) => f.q.startsWith(q))?.a ?? '';

const CHAT: HelpAction = { kind: 'chat', msg: MSG.general() };
const CALL: HelpAction = { kind: 'call' };

/** Listed in the order a customer is most likely to need them. */
const ALL: HelpTopic[] = [
  { id: 'delivery', label: 'Same-day delivery', keys: ['deliver', 'today', 'same day', 'same-day', 'tonight', 'tomorrow', 'aaj', 'kal', 'reach', 'area'],
    answer: [pol('delivery', 'Same-day delivery'), pol('delivery', 'Where we deliver')], actions: [CHAT, CALL] },
  { id: 'charges', label: 'Delivery charges', keys: ['charge', 'fee', 'shipping', 'delivery cost', 'delivery price'],
    answer: [pol('delivery', 'Delivery charges')], actions: [CHAT] },
  { id: 'order', label: 'How to order', keys: ['how to order', 'how do i order', 'place order', 'order kaise', 'buy', 'checkout', 'cart', 'payment', 'pay ', 'upi'],
    answer: [faq('How do I order'), pol('terms', 'Payments')], actions: [{ kind: 'link', href: '/shop', label: 'Browse flowers' }, CHAT] },
  { id: 'price', label: 'Price of a design', keys: ['price', 'cost', 'rate', 'kitna', 'kitne', 'budget', 'cheap', 'expensive'],
    answer: ['Prices are shown on each product. For designs marked “Price on request”, message or call us for the latest price.', polItem('terms', 'Prices', 1)], actions: [CHAT, CALL] },
  { id: 'custom', label: 'Custom bouquet', keys: ['custom', 'personal', 'initial', 'name on', 'colour', 'color', 'design my', 'special'],
    answer: [faq('Can I get a customised')], actions: [{ kind: 'chat', msg: MSG.service('Custom bouquet') }] },
  { id: 'decor', label: 'Wedding & event decor', keys: ['wedding', 'decor', 'mandap', 'stage', 'car', 'room', 'event', 'engagement', 'mandir', 'puja', 'funeral', 'haldi', 'mehndi'],
    answer: [faq('Do you do car'), polItem('terms', 'Prices', 2)], actions: [{ kind: 'chat', msg: MSG.quote(), label: 'Get a quote' }, { kind: 'link', href: '/services', label: 'See decorations' }] },
  { id: 'wholesale', label: 'Wholesale & bulk', keys: ['wholesale', 'bulk', 'loose', 'corporate', 'office', 'reseller', 'decorator'],
    answer: [faq('Do you sell wholesale')], actions: [{ kind: 'link', href: '/corporate', label: 'Bulk orders' }, { kind: 'chat', msg: MSG.service('Wholesale flowers') }] },
  { id: 'hours', label: 'Timings & address', keys: ['timing', 'open', 'close', 'hours', 'address', 'where is', 'where are', 'location', 'visit', 'direction', 'dukaan', 'shop kaha'],
    answer: [faq('What are your shop timings')], actions: [{ kind: 'map' }, CALL] },
  { id: 'change', label: 'Change or cancel an order', keys: ['cancel', 'refund', 'change my', 'modify', 'damaged', 'wrong', 'complain', 'replace', 'order id', 'my order'],
    answer: [pol('refund', 'Changes and cancellations'), pol('refund', 'Quality issues')], actions: [{ kind: 'chat', msg: MSG.orderHelp() }, CALL] },
  { id: 'human', label: 'Talk to us', keys: ['talk', 'human', 'person', 'someone', 'contact', 'number', 'phone', 'call'],
    answer: [`Call us on ${business.displayPhone} or send us a message. ${faq('What are your shop timings').split('.')[0]}.`], actions: [CHAT, CALL] },
];

/** A topic whose source text was removed from the FAQ or policies simply drops out. */
const TOPICS = ALL.map((t) => ({ ...t, answer: t.answer.filter(Boolean) })).filter((t) => t.answer.length > 0);

export const helpTopics = TOPICS;

/** On a product page, a first question about that product. */
export const productTopic = (p: Product): HelpTopic => ({
  id: `product:${p.slug}`, label: `About ${p.name}`, keys: [],
  answer: [p.price
    ? `${p.name} is ${formatPrice(p.price)}. Add it to your cart and place your order from the cart, or message us to order it directly.`
    : `${p.name} is priced on request. Message or call us for the latest price.`],
  actions: [{ kind: 'chat', msg: MSG.product(p), label: p.price ? 'Order this' : 'Ask price' }, CALL],
});

/** Specific topics are checked before broad ones, so "delivery charges" finds Charges, not Delivery. */
const MATCH_ORDER = ['change', 'charges', 'price', 'wholesale', 'decor', 'custom', 'hours', 'delivery', 'order', 'human'];

/** Best topic for a typed question, by how many of its keywords appear; undefined if none. */
export function matchTopic(question: string): HelpTopic | undefined {
  const q = ` ${question.toLowerCase().replace(/\s+/g, ' ')} `;
  let best: HelpTopic | undefined;
  let top = 0;
  for (const id of MATCH_ORDER) {
    const t = TOPICS.find((x) => x.id === id);
    const score = t ? t.keys.filter((k) => q.includes(k)).length : 0;
    if (score > top) { best = t; top = score; }
  }
  return best;
}
