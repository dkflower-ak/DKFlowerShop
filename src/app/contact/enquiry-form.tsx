'use client';
import { WhatsAppForm } from '@/components/whatsapp-form';

export function EnquiryForm() {
  return (
    <div className="mt-6">
      <WhatsAppForm title="📩 Website Enquiry" fields={[
        { name: 'name', label: 'Your name', required: true },
        { name: 'phone', label: 'Phone number', type: 'tel', required: true },
        { name: 'occasion', label: 'Occasion', type: 'select', options: ['Bouquet / Gift', 'Birthday', 'Anniversary', 'Wedding Decoration', 'Car Decoration', 'Room Decoration', 'Funeral Flowers', 'Wholesale / Bulk', 'Other'] },
        { name: 'date', label: 'Date required', type: 'date' },
        { name: 'message', label: 'Message', type: 'textarea', required: true, full: true, placeholder: 'Tell us what you need…' },
      ]} />
    </div>
  );
}
