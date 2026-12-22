'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MapPin, MessageCircleQuestion, Phone, RotateCcw, SendHorizontal, X } from 'lucide-react';
import { business } from '@/config/business';
import { getProduct } from '@/data/products';
import { helpTopics, matchTopic, productTopic, type HelpAction, type HelpTopic } from '@/data/help';
import { MSG, whatsappUrl } from '@/lib/whatsapp';
import { LogoMark } from './logo';
import { useEscape } from './hooks';

type Msg = { id: number; from: 'user'; text: string } | { id: number; from: 'bot'; topic?: HelpTopic; question?: string };

export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 1 1 8 4.42zm8.02-17.45A11.27 11.27 0 0 0 1.95 17.62L.35 23.5l6.01-1.58a11.26 11.26 0 0 0 5.68 1.45c6.22 0 11.28-5.06 11.28-11.28 0-3.01-1.17-5.85-3.3-7.98z" /></svg>
  );
}

const pill = 'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition';

function Action({ a, close }: { a: HelpAction; close: () => void }) {
  if (a.kind === 'chat') return (
    <a href={whatsappUrl(a.msg)} target="_blank" rel="noopener" className={`${pill} bg-[#1FAF5A] text-white hover:bg-[#178A47]`}>
      <WhatsAppIcon />{a.label ?? 'Message us'}
    </a>
  );
  if (a.kind === 'call') return <a href={`tel:${business.phone}`} className={`${pill} border border-blush-200 bg-white hover:border-brand hover:text-brand`}><Phone size={14} />Call</a>;
  if (a.kind === 'map') return <a href={business.directions} target="_blank" rel="noopener" className={`${pill} border border-blush-200 bg-white hover:border-brand hover:text-brand`}><MapPin size={14} />Directions</a>;
  return <Link href={a.href} onClick={close} className={`${pill} border border-brand/30 bg-white text-brand hover:bg-brand hover:text-white`}>{a.label}<ArrowRight size={14} /></Link>;
}

/**
 * Floating "Quick help": tap a common question (or type one) and get the answer straight from the
 * site's FAQ and policies, with the right next step. Anything it can't answer goes to the shop as a message.
 */
export function QuickHelp() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [thread, setThread] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const close = () => setOpen(false);
  useEscape(open, close);

  const product = useMemo(() => { const m = path.match(/^\/shop\/([^/?#]+)/); return m ? getProduct(m[1]) : undefined; }, [path]);
  const topics = useMemo(() => (product ? [productTopic(product), ...helpTopics] : helpTopics), [product]);

  useEffect(() => setOpen(false), [path]);
  // One gentle hint per visit, a little after the page settles.
  useEffect(() => {
    try { if (sessionStorage.getItem('dk-help-hint')) return; } catch { return; }
    const show = setTimeout(() => { setTeaser(true); try { sessionStorage.setItem('dk-help-hint', '1'); } catch {} }, 9000);
    const hide = setTimeout(() => setTeaser(false), 17000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);
  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: 'smooth' }); }, [thread, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const reply = (user: string, bot: Omit<Extract<Msg, { from: 'bot' }>, 'id' | 'from'>) => {
    setThread((t) => [...t, { id: nextId.current++, from: 'user', text: user }]);
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setTyping(false); setThread((t) => [...t, { id: nextId.current++, from: 'bot', ...bot }]); }, 550);
  };
  const ask = (t: HelpTopic) => reply(t.label, { topic: t });
  const submit = () => {
    const q = draft.trim();
    if (!q) return;
    setDraft('');
    reply(q, { topic: matchTopic(q), question: q });
  };
  const toggle = () => { setOpen((o) => !o); setTeaser(false); };

  const last = thread[thread.length - 1];
  const lastTopic = last?.from === 'bot' ? last.topic?.id : undefined;

  return (
    <>
      {/* Launcher (lifts above the product page's sticky buy bar like the other floating buttons) */}
      <div className="float-offset fixed bottom-5 right-5 z-40">
        <div role="status" className={`absolute bottom-2 right-full mr-3 w-max max-w-[60vw] rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-sm shadow-xl ring-1 ring-blush-200 transition duration-300 ${teaser && !open ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'}`}>
          Questions? <button onClick={toggle} className="font-semibold text-brand hover:underline">Get quick answers</button>
        </div>
        <button onClick={toggle} aria-expanded={open} aria-controls="quick-help" aria-label={open ? 'Close quick help' : 'Open quick help'}
          className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition hover:scale-105 hover:bg-brand-dark">
          <span className={`col-start-1 row-start-1 transition duration-300 ${open ? 'rotate-90 scale-50 opacity-0' : ''}`}><MessageCircleQuestion size={26} /></span>
          <span className={`col-start-1 row-start-1 transition duration-300 ${open ? '' : '-rotate-90 scale-50 opacity-0'}`}><X size={24} /></span>
        </button>
      </div>

      {/* Panel: a bottom sheet on phones, a card above the launcher on larger screens */}
      <section id="quick-help" role="dialog" aria-label="Quick help" aria-hidden={!open}
        className={`fixed inset-x-3 bottom-3 z-[55] flex max-h-[min(640px,calc(100dvh-5rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-blush-200 transition duration-300 sm:inset-x-auto sm:bottom-24 sm:right-5 sm:max-h-[min(560px,calc(100dvh-8rem))] sm:w-[380px]
          ${open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none invisible translate-y-4 scale-95 opacity-0'}`}>
        <header className="flex items-center gap-3 bg-gradient-to-br from-brand to-brand-dark px-4 py-3.5 text-white">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white"><LogoMark className="h-5 w-auto text-brand" /></span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold leading-tight">{business.name}</p>
            <p className="text-xs text-white/75">Quick help · Open 24 × 7</p>
          </div>
          {thread.length > 0 && <button onClick={() => { clearTimeout(timer.current); setTyping(false); setThread([]); }} aria-label="Start over" title="Start over" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15"><RotateCcw size={17} /></button>}
          <button onClick={close} aria-label="Close quick help" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15"><X size={20} /></button>
        </header>

        <div ref={body} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-blush/60 px-4 py-4 text-sm">
          <Bubble>Hi! 👋 How can we help? Pick a question or type your own.</Bubble>

          {thread.map((m) => m.from === 'user'
            ? <p key={m.id} className="fade-up ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2 text-white">{m.text}</p>
            : (
              <Bubble key={m.id}>
                {m.topic
                  ? m.topic.answer.map((a, i) => <p key={i} className={i ? 'mt-2' : ''}>{a}</p>)
                  : <p>We don’t have a quick answer for that one. Send it to us and we’ll reply.</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.topic?.actions.map((a, i) => <Action key={i} a={a} close={close} />)}
                  {!m.topic && m.question && <><Action a={{ kind: 'chat', msg: MSG.question(m.question), label: 'Send question' }} close={close} /><Action a={{ kind: 'call' }} close={close} /></>}
                </div>
                {m.topic && m.question && (
                  <a href={whatsappUrl(MSG.question(m.question))} target="_blank" rel="noopener" className="mt-3 inline-block text-xs text-muted underline underline-offset-2 hover:text-brand">Not what you asked? Send us your question</a>
                )}
              </Bubble>
            ))}

          {typing && (
            <Bubble><span className="flex gap-1 py-1" aria-label="Typing">{[0, 150, 300].map((d) => <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand/50" style={{ animationDelay: `${d}ms` }} />)}</span></Bubble>
          )}

          {!typing && (
            <div className="fade-up pt-1">
              {thread.length > 0 && <p className="mb-2 text-xs font-medium text-muted">Anything else?</p>}
              <div className="flex flex-wrap gap-2">
                {topics.filter((t) => t.id !== lastTopic).map((t) => (
                  <button key={t.id} onClick={() => ask(t)}
                    className={`rounded-full border px-3 py-1.5 text-left text-xs font-medium transition hover:border-brand hover:bg-brand hover:text-white ${t.id.startsWith('product:') ? 'border-brand bg-white text-brand' : 'border-blush-200 bg-white text-ink'}`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex items-center gap-2 border-t border-blush-200 bg-white p-3">
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your question…" aria-label="Type your question" maxLength={300}
            className="h-11 min-w-0 flex-1 rounded-full border border-blush-200 bg-white px-4 text-sm outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/15" />
          <button disabled={!draft.trim()} aria-label="Send" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-dark disabled:opacity-40"><SendHorizontal size={18} /></button>
        </form>
      </section>
    </>
  );
}

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="fade-up flex items-end gap-2">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white ring-1 ring-blush-200"><LogoMark className="h-3.5 w-auto text-brand" /></span>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 leading-relaxed text-ink shadow-sm">{children}</div>
    </div>
  );
}
