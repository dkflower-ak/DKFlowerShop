'use client';
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { business } from '@/config/business';
import { MSG, whatsappUrl } from '@/lib/whatsapp';
import { MOBILE, NAME, cleanMobile } from '@/lib/validate';
import { isoDate, istNow } from '@/lib/time';

export type Field = { name: string; label: string; type?: 'text' | 'tel' | 'date' | 'number' | 'select' | 'textarea'; required?: boolean; options?: string[]; full?: boolean; placeholder?: string };

/** A form that sends its answers to the shop as a pre-filled WhatsApp message. */
export function WhatsAppForm({ title, fields, submit = 'Send Message' }: { title: string; fields: Field[]; submit?: string }) {
  const [sent, setSent] = useState(false);
  const [today, setToday] = useState('');
  useEffect(() => setToday(isoDate(istNow())), []);
  return (
    <form className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const msg = MSG.form(title, fields.map((x) => { const v = String(f.get(x.name) || '').trim(); return [x.label, v && x.type === 'tel' ? `+91 ${v}` : v]; }));
        window.open(whatsappUrl(msg), '_blank', 'noopener');
        setSent(true);
      }}>
      {fields.map((x) => {
        const cls = 'input mt-1.5';
        const control = x.type === 'select'
          ? <select name={x.name} required={x.required} className={cls} defaultValue={x.options?.[0]}>{x.options?.map((o) => <option key={o}>{o}</option>)}</select>
          : x.type === 'textarea'
            ? <textarea name={x.name} required={x.required} maxLength={1000} rows={4} placeholder={x.placeholder} className={cls} />
            : x.type === 'tel'
              ? <input name={x.name} required={x.required} type="tel" inputMode={MOBILE.inputMode} autoComplete="tel-national" pattern={MOBILE.pattern} title={MOBILE.title} placeholder={x.placeholder || MOBILE.placeholder} onInput={(e) => { e.currentTarget.value = cleanMobile(e.currentTarget.value); }} className={cls} />
              : <input name={x.name} required={x.required} type={x.type || 'text'} placeholder={x.placeholder} className={cls}
                {...(x.type === 'date' ? { min: today } : x.name === 'name' ? NAME : { maxLength: 200 })} />;
        return (
          <label key={x.name} className={`block text-sm font-medium ${x.full ? 'sm:col-span-2' : ''}`}>
            {x.label}{x.required ? <span className="text-brand"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
            {control}
          </label>
        );
      })}
      <button className="btn-primary sm:col-span-2"><MessageCircle size={18} />{submit}</button>
      {sent && <p className="text-center text-sm text-green-700 sm:col-span-2">Opening WhatsApp… If it didn’t open, message us on {business.displayPhone}.</p>}
    </form>
  );
}
