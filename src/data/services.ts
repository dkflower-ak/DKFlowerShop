const I = (n: string) => `/images/shop/${n}.webp`;
const shop = (c: string) => `/shop?c=${encodeURIComponent(c)}`;

export type Service = { title: string; image: string; text: string; href?: string };

export const services: Service[] = [
  { title: 'Car Decoration', image: I('wedding-car-decoration'), text: 'Fresh rose and greenery decoration for the wedding car of the bride and groom.', href: '/shop/wedding-car-decoration' },
  { title: 'Wedding Decoration', image: I('wedding-mandap-decoration'), text: 'Mandap, stage, entrance, aisle and jaimala, complete wedding flower decor.', href: shop('Wedding') },
  { title: 'Room Decoration', image: I('premium-room-decoration'), text: 'Romantic bed, petal and room decoration for anniversaries, honeymoons and surprises.', href: shop('Decoration') },
  { title: 'Flower Customisation', image: I('initial-letter-rose-bouquet'), text: 'Names, initials, hearts and any design you imagine, made in fresh flowers.', href: shop('Custom') },
  { title: 'Flower Bouquets', image: I('pretty-in-pink-roses'), text: 'Roses, lilies, orchids, sunflowers and mixed bouquets for every occasion.', href: '/shop' },
  { title: 'Funeral Decoration', image: I('funeral-flower-decoration'), text: 'Respectful flower decoration for last rites, chautha and prayer meets.', href: '/shop/funeral-flower-decoration' },
  { title: 'Funeral Bouquets & Wreaths', image: I('white-lily-rose-bouquet'), text: 'White lilies, roses, rajnigandha and standing sprays for condolences.', href: shop('Sympathy') },
  { title: 'Bridal Bouquet', image: I('bridal-bouquet'), text: 'Soft, elegant hand bouquets designed around the bride’s outfit and theme.', href: '/shop/bridal-bouquet' },
  { title: 'Flower Jewellery', image: I('floral-crown'), text: 'Floral crowns, haldi & mehendi jewellery, gajra and kaleere made fresh.', href: '/shop/floral-crown' },
  { title: 'Entrance & Gate Decoration', image: I('entrance-door-decoration-2'), text: 'Flower arches and door decoration for weddings, griha pravesh and events.', href: '/shop/entrance-door-decoration' },
  { title: 'Mandir & Puja Decoration', image: I('mandir-puja-decoration'), text: 'Marigold and rose decoration for mandir, Ganesh sthapna, Navratri and pujas.', href: '/shop/mandir-puja-decoration' },
  { title: 'Aisle & Stage Decoration', image: I('wedding-aisle-decoration'), text: 'Floral aisle runners, stage backdrops and pathway decor for ceremonies.', href: '/shop/wedding-aisle-decoration' },
  { title: 'Birthday & Anniversary Surprises', image: I('rose-petal-room-decoration'), text: 'Petal hearts, heart arrangements and surprise setups for your loved ones.', href: shop('Anniversary') },
  { title: 'Flower Baskets & Gifting', image: I('flower-basket'), text: 'Beautiful flower baskets and gift arrangements, delivered to the door.', href: '/shop/flower-basket' },
  { title: 'Wholesale Flowers', image: I('wholesale-hydrangea-blue'), text: 'Loose flowers in bulk: roses, hydrangeas, lilies, marigold and more for events and resellers.' },
];
