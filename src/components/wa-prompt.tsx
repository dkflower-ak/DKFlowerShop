'use client';
import { useCallback, useEffect, useState, type ChangeEvent } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { business } from '@/config/business';
import { isoDate, istNow, prettyDate } from '@/lib/time';
import { NAME } from '@/lib/validate';
import { useEscape, useLockBody } from './hooks';

/** A template line like "*Delivery date:* " (label with nothing after it) is a detail to ask for. */
const BLANK = /^\*([^*]+):\* $/;
const OCCASIONS = ['Wedding', 'Engagement', 'Birthday', 'Anniversary', 'Puja', 'Other'];
const PH: Record<string, string> = {
  Name: 'Your name', 'Looking for': 'e.g. Red rose bouquet', 'Delivery area': 'e.g. Delhi Cantt', Area: 'e.g. Delhi Cantt',
  'Event time': 'e.g. 7 PM', 'Venue / area': 'e.g. Banquet hall, Janakpuri', Details: 'Anything we should know',
  'Theme / colours': 'e.g. Pink and white', 'Approx. budget': 'Your budget', 'Order ID': 'From your order message',
};
const kind = (label: string) => (/date/i.test(label) ? 'date' : label === 'Occasion' ? 'occasion' : /^(delivery )?area$/i.test(label) ? 'area' : 'text');
type Prompt = { base: string; text: string; fields: string[] };

/**
 * Catches clicks on any WhatsApp link whose message has blank details,
 * asks for those details in a small popup, then opens WhatsApp with them filled in.
 */
export function WhatsAppPrompt() {
  const [p, setP] = useState<Prompt | null>(null);
  const [vals, setVals] = useState<Record<string, string>>({});
  const [today, setToday] = useState('');
  const close = useCallback(() => setP(null), []);
  useLockBody(!!p);
  useEscape(!!p, close);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href);
      const text = url.searchParams.get('text') || '';
      const fields = text.split('\n').map((l) => l.match(BLANK)?.[1]).filter((x): x is string => !!x);
      if (!fields.length) return;
      e.preventDefault();
      let saved: Record<string, string> = {};
      try { saved = JSON.parse(localStorage.getItem('dk-customer') || '{}'); } catch {}
      setVals(Object.fromEntries(fields.map((f) => [f, f === 'Name' ? saved.name || '' : kind(f) === 'area' ? saved.area || '' : ''])));
      setToday(isoDate(istNow()));
      setP({ base: url.origin + url.pathname, text, fields });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const send = (fill: boolean) => {
    if (!p) return;
    const msg = fill
      ? p.text.split('\n').flatMap((l) => {
          const m = l.match(BLANK);
          if (!m) return [l];
          const v = (vals[m[1]] || '').trim();
          return v ? [`*${m[1]}:* ${kind(m[1]) === 'date' ? prettyDate(v) : v}`] : [];
        }).join('\n').replace(/\n{3,}/g, '\n\n').trim()
      : p.text;
    const name = (vals.Name || '').trim();
    if (fill && name) {
      try { localStorage.setItem('dk-customer', JSON.stringify({ ...JSON.parse(localStorage.getItem('dk-customer') || '{}'), name })); } catch {}
    }
    window.open(`${p.base}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setP(null);
  };

  if (!p) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-4" onClick={close}>
      <form role="dialog" aria-modal="true" aria-labelledby="wa-title" onClick={(e) => e.stopPropagation()} onSubmit={(e) => { e.preventDefault(); send(true); }}
        className="fade-up max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:max-w-md sm:rounded-3xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="wa-title" className="text-lg font-bold">Almost there!</h2>
            <p className="mt-1 text-sm text-muted">A few details help us reply faster.</p>
          </div>
          <button type="button" onClick={close} className="icon-btn -mr-2 -mt-1 shrink-0" aria-label="Close"><X size={20} /></button>
        </div>
        <div className="mt-5 grid gap-4">
          {p.fields.map((f, i) => {
            const k = kind(f);
            const req = f === 'Name';
            const common = {
              id: `wa-${i}`, value: vals[f] || '', className: 'input', autoFocus: i === 0 && !vals[f],
              onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setVals((v) => ({ ...v, [f]: e.target.value })),
            };
            return (
              <label key={f} htmlFor={`wa-${i}`} className="block text-sm font-medium">
                {f}{req ? <span className="text-brand"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
                <div className="mt-1.5">
                  {k === 'date' ? <input type="date" min={today} {...common} />
                    : k === 'occasion' ? <select {...common}><option value="">Select occasion</option>{OCCASIONS.map((o) => <option key={o}>{o}</option>)}</select>
                    : <input {...common} {...(req ? { ...NAME, required: true, autoComplete: 'name' } : { maxLength: 100, autoComplete: 'off' })}
                        list={k === 'area' ? 'wa-areas' : undefined} placeholder={PH[f] ?? ''} />}
                </div>
              </label>
            );
          })}
          <datalist id="wa-areas">{business.areas.map((a) => <option key={a} value={a} />)}</datalist>
        </div>
        <button className="btn-wa mt-6 w-full !py-3.5"><MessageCircle size={18} />Continue to WhatsApp</button>
        <button type="button" onClick={() => send(false)} className="mt-3 w-full text-center text-sm text-muted hover:text-brand">Skip and continue</button>
      </form>
    </div>
  );
}
