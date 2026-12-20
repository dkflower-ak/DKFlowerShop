export type Product = { slug: string; name: string; category: string; price: number; image: string; cardImage?: string; description: string; tag?: string; imagePosition?: string };
export const products: Product[] = [
 {slug:'classic-red-rose-bouquet',name:'Classic Red Rose Bouquet',category:'Rose Bouquets',price:999,image:'/images/products/red-rose-bouquet-cutout.png',cardImage:'/images/products/red-rose-bouquet-card.jpg',description:'A timeless bouquet of fresh red roses, arranged for a thoughtful gift.'},
 {slug:'pink-lily-bouquet',name:'Pink Lily Bouquet',category:'Bouquets',price:1599,image:'/images/products/pink-lily-bouquet-cutout.png',cardImage:'/images/products/pink-lily-bouquet-card.jpg',description:'Soft pink lilies arranged for a birthday, celebration or just because.'},
 {slug:'mixed-gerbera-bouquet',name:'Mixed Flower Bouquet',category:'Bouquets',price:1299,image:'/images/products/mixed-celebration-bouquet-cutout.png',cardImage:'/images/products/mixed-celebration-bouquet-card.jpg',description:'A bright mixed arrangement for a cheerful celebration.'},
 {slug:'sunflower-bouquet',name:'Sunshine Bouquet',category:'Bouquets',price:1499,image:'/images/products/sunflower-bouquet-cutout.png',cardImage:'/images/products/sunflower-bouquet-card.jpg',description:'Golden sunflowers and colourful blooms arranged to send a warm, happy thought.'},
 {slug:'birthday-flower-bouquet',name:'Birthday Flower Bouquet',category:'Birthday',price:1799,image:'/images/products/pink-lily-mixed-bouquet.jpeg',description:'A colourful bouquet to make a birthday feel a little more special.',imagePosition:'50% 36%'},
 {slug:'anniversary-roses',name:'Anniversary Rose Box',category:'Anniversary',price:2499,image:'/images/products/rose-box-arrangement.jpeg',description:'A rose arrangement for sharing a heartfelt anniversary moment.'},
 {slug:'purple-orchid-bouquet',name:'Purple Orchid Bouquet',category:'Bouquets',price:2299,image:'/images/products/blue-orchid-bouquet-cutout.png',description:'A striking arrangement of blue and violet orchids with delicate greenery.'},
 {slug:'custom-flower-bouquet',name:'Custom Flower Bouquet',category:'Custom',price:1999,image:'/images/products/wedding-table-flowers.jpeg',description:'A personal arrangement made around your colours and occasion.',imagePosition:'50% 36%'},
];
export const formatPrice = (n:number) => `₹${n.toLocaleString('en-IN')}`;
