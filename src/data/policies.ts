import { business } from '@/config/business';
import type { Block } from '@/components/prose';

// Template policies: review and adjust to match how you actually work.

export const policies: Record<string, { title: string; description: string; updated: string; blocks: Block[] }> = {
  delivery: {
    title: 'Delivery Policy', updated: '22 December 2026',
    description: 'Delivery areas, timing and charges for DK Flower Shop orders.',
    blocks: [
      { h: 'Where we deliver', p: `We deliver across ${business.areas.join(', ')} and nearby areas of New Delhi. For other locations, message us.` },
      { h: 'Same-day delivery', p: 'Same-day delivery is often possible. Message or call us to confirm before you order.' },
      { h: 'Delivery charges', p: 'Delivery charges depend on your area and order size. We confirm the exact amount with you before you pay.' },
      { h: 'Delivery time', p: 'Tell us your preferred delivery time at checkout and we will confirm it with you. Traffic and weather can sometimes cause small delays.' },
      { h: 'Festival days', p: 'On busy days such as Valentine’s Day, Mother’s Day, Karva Chauth and Diwali, please order early. Delivery windows may be wider on these days.' },
      { h: 'If the recipient is not available', p: 'Our delivery partner will call the recipient (or you). With permission, we can leave the order with a family member, neighbour or security guard. If we cannot reach anyone, we will coordinate a re-delivery.' },
      { h: 'Order confirmation', p: 'Your order is confirmed only after we reply with availability, the final amount and payment details.' },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy', updated: '22 December 2026',
    description: 'Cancellation, replacement and refund rules for flower and decoration orders at DK Flower Shop.',
    blocks: [
      { p: 'Fresh flowers are perishable and every order is made specially for you. If you need to change or cancel an order, please contact us as early as possible.' },
      { h: 'Changes and cancellations', p: 'Call or message us with your order ID. We will do our best to help, depending on how far your order has been prepared.' },
      { h: 'Quality issues', p: 'If your flowers arrive damaged, send us a photo on the same day and we will sort it out with you.' },
      { h: 'Contact', p: `For any cancellation or refund, call or message us on ${business.displayPhone} and share your order ID.` },
    ],
  },
  terms: {
    title: 'Terms & Conditions', updated: '22 December 2026',
    description: 'Terms for using the DK Flower Shop website and placing orders.',
    blocks: [
      { h: 'About us', p: `${business.name} is a florist located at ${business.address}. By using this website or placing an order, you agree to these terms.` },
      { h: 'Orders', list: ['Orders placed on this website are sent to us on WhatsApp. An order is confirmed only after we reply with availability, the final amount and payment details.', 'We may decline an order if flowers are unavailable or the delivery location cannot be served.'] },
      { h: 'Prices', list: ['All prices are in Indian Rupees (INR).', 'Prices may change with seasonal flower costs; the price we confirm with you is final.', 'Decoration prices are for the design shown. The final quote may vary with venue size, flower choice and setup requirements.'] },
      { h: 'Product images', p: 'Photos show our actual work. Flowers are natural and seasonal, so colours and shapes can vary slightly. If a flower is unavailable, we substitute one of equal or higher value in the same style.' },
      { h: 'Payments', p: 'Payment details are shared when we confirm your order. Decoration bookings may require an advance payment to confirm the date.' },
      { h: 'Your responsibilities', p: 'Please provide a correct delivery address, phone number and recipient details. We are not responsible for delays or failed deliveries caused by incorrect information.' },
      { h: 'Policies', p: 'Our Delivery Policy, Refund & Cancellation Policy and Privacy Policy form part of these terms.' },
      { h: 'Governing law', p: 'These terms are governed by the laws of India. Any disputes are subject to the jurisdiction of the courts of New Delhi.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy', updated: '22 December 2026',
    description: 'How DK Flower Shop collects, uses and protects your personal information.',
    blocks: [
      { h: 'Information we collect', list: ['Your name, phone number and delivery address.', 'Recipient name, phone number and gift message, if you provide them.', 'Messages you send us on WhatsApp, by phone or through the forms on this website.'] },
      { h: 'How we use it', list: ['To confirm, prepare and deliver your order.', 'To contact you about your order or booking.', 'To improve our products and service.'] },
      { h: 'Information stored on your device', p: 'Your cart, wishlist and checkout details (name, phone, area and address) are saved in your browser’s local storage so you don’t have to retype them. This data stays on your device and is not sent to us until you place an order. You can clear it anytime by clearing your browser data.' },
      { h: 'Third-party services', p: 'Orders and enquiries are sent through WhatsApp, and our contact page shows an embedded Google Map. These services have their own privacy policies.' },
      { h: 'Sharing', p: 'We never sell your information. We share delivery details only with the person delivering your order.' },
      { h: 'Your choices', p: `You can ask us to update or delete your information at any time by calling or messaging ${business.displayPhone}.` },
    ],
  },
};
