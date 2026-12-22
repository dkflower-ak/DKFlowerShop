import type { Block } from '@/components/prose';

export type Guide = { slug: string; title: string; description: string; date: string; image: string; related: string; blocks: Block[] };

export const guides: Guide[] = [
  {
    slug: 'flower-meanings-gift-guide', date: '2026-12-22', image: '/images/shop/mixed-colour-rose-bouquet.webp', related: '/shop',
    title: 'Flower Meanings: Which Flowers to Gift for Every Occasion',
    description: 'A simple guide to what roses, lilies, orchids, sunflowers and other flowers mean: and which ones to send for birthdays, anniversaries, apologies and more.',
    blocks: [
      { p: 'Every flower carries a message. Choosing the right bloom (and colour) makes your gift feel even more personal. Here is a quick guide from our florists in Delhi Cantt.' },
      { h: 'Roses', list: ['Red roses: love and romance. Perfect for anniversaries, proposals and Valentine’s Day.', 'Pink roses: admiration and gratitude. Lovely for birthdays, mothers and friends.', 'White roses: purity and new beginnings. Popular for weddings and sympathy.', 'Yellow roses: friendship and joy. Great for congratulations and “just because”.'] },
      { h: 'Lilies', p: 'Lilies stand for devotion and renewal. Pink oriental lilies are a fragrant birthday favourite, while white lilies are a graceful choice for weddings and condolences.' },
      { h: 'Orchids', p: 'Orchids symbolise luxury, strength and admiration. They last long, which makes them ideal for corporate gifts, new homes and anniversaries.' },
      { h: 'Sunflowers & gerberas', p: 'Both are all about happiness and positivity. Send them for birthdays, get-well wishes, exam results or to cheer someone up.' },
      { h: 'Carnations', p: 'Carnations mean love and admiration, pink carnations are traditionally linked to a mother’s love, making them a Mother’s Day classic.' },
      { h: 'Rajnigandha & marigold', p: 'Fragrant rajnigandha (tuberose) brings peace and is widely used for pujas and condolences. Marigold (genda) is auspicious: essential for weddings, festivals and temple decoration.' },
      { h: 'Quick picks by occasion', list: ['Birthday: pink lilies, mixed bouquets, sunflowers', 'Anniversary: red roses, rose boxes, heart arrangements', 'Apology: white or pink roses', 'Congratulations: yellow roses, orchids, sunflowers', 'Sympathy: white lilies, white roses, rajnigandha', 'Puja & festivals: marigold, roses, rajnigandha'] },
      { h: 'Need help choosing?', p: 'Tell us the occasion and your budget and we’ll suggest the perfect bouquet, with same-day delivery across Delhi Cantt.' },
    ],
  },
  {
    slug: 'funeral-sympathy-flowers-etiquette', date: '2026-12-22', image: '/images/shop/white-elegance-bouquet.webp', related: '/shop?c=Sympathy',
    title: 'Funeral & Sympathy Flowers: A Simple Etiquette Guide',
    description: 'What flowers to send for a funeral, chautha or prayer meet, which colours are appropriate, and what to write on the card.',
    blocks: [
      { p: 'Sending flowers is a gentle way to show you care during a difficult time. If you are unsure what is appropriate, this short guide will help.' },
      { h: 'Which colours to choose', p: 'White and cream are the most common choices as they represent peace and respect. Soft pastels are also suitable. Avoid very bright, celebratory colours unless the family has requested them.' },
      { h: 'Common sympathy arrangements', list: ['Sympathy bouquets: white lilies, white roses or rajnigandha, sent to the family’s home.', 'Standing sprays and wreaths: displayed at the funeral, cremation ground or prayer meet.', 'Garlands: for the photograph of the departed at home or at the prayer meet.', 'Funeral decoration: complete flower decoration for last rites and chautha.'] },
      { h: 'When and where to send', p: 'Flowers can be sent to the family home, the funeral venue or the prayer meet (chautha / uthala). Share the venue, date and time with us so we can deliver on time.' },
      { h: 'What to write on the card', list: ['“With deepest sympathy and heartfelt condolences.”', '“May their soul rest in peace. Thinking of you and your family.”', '“Our thoughts and prayers are with you during this difficult time.”'] },
      { h: 'We can help, any time', p: 'We are open 24 × 7 and can arrange urgent same-day sympathy flowers and funeral decoration in Delhi Cantt and nearby areas. Call or message us and we’ll take care of everything.' },
    ],
  },
  {
    slug: 'wedding-flower-decoration-cost-delhi', date: '2026-12-22', image: '/images/shop/wedding-mandap-decoration.webp', related: '/shop?c=Wedding',
    title: 'Wedding Flower Decoration Cost Guide (Delhi)',
    description: 'How much wedding flower decoration costs at DK Flower Shop (mandap, entrance, aisle, car and room decoration) plus what affects the price and how to save.',
    blocks: [
      { p: 'Planning a wedding in Delhi? Flowers make a huge difference to how your celebration looks and feels. Here is what our popular wedding decorations cost, and what changes the price.' },
      { h: 'Our wedding decoration prices', list: ['Wedding mandap decoration: ₹34,999', 'Entrance door decoration: ₹12,000', 'Wedding aisle decoration: ₹8,000', 'Wedding car decoration: ₹12,499', 'Room decoration: ₹7,000 to ₹14,499', 'Floral crown (flower jewellery): ₹2,999'] },
      { p: 'These prices are for the designs shown on our website. Your final quote depends on your venue and choices.' },
      { h: 'What affects the cost', list: ['Flower type: local flowers like marigold, roses and rajnigandha cost less than imported orchids, hydrangeas or lilies.', 'Season: peak wedding season (roughly November to February) and festival dates push flower prices up.', 'Size of the venue: larger mandaps, longer aisles and taller arches need more flowers.', 'Design complexity: dense, all-fresh-flower designs take more flowers and labour.', 'Setup timing: early-morning or late-night setups may need extra staff.'] },
      { h: 'Tips to save on wedding flowers', list: ['Mix seasonal local flowers with a few premium blooms for impact.', 'Reuse ceremony flowers at the reception.', 'Focus on high-impact spots: entrance, mandap and stage.', 'Book early so we can source flowers at better rates.'] },
      { h: 'Get a free quote', p: 'Share your date, venue and theme with us and we’ll send design ideas and an exact quote. No obligation.' },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
