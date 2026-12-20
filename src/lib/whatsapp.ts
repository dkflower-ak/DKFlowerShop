import { business } from '@/config/business';
export function whatsappUrl(message: string) { return `https://wa.me/${business.phone.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`; }
export function productEnquiry(name:string, price:string, quantity=1) { return `Hello DK Flower Shop,\n\nI would like to enquire about:\n\nProduct: ${name}\nQuantity: ${quantity}\nIndicative price: ${price}\n\nPlease confirm availability and ordering details.`; }
