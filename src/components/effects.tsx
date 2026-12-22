'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Fades in every `.reveal` section as it scrolls into view. */
export function RevealObserver() {
  const path = usePathname();
  useEffect(() => {
    let io: IntersectionObserver | undefined;
    const run = () => {
      const all = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.in)'));
      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { all.forEach((e) => e.classList.add('in')); return; }
      // Sections already on screen stay visible; only those below the fold wait to fade in.
      all.forEach((e) => { if (e.getBoundingClientRect().top < window.innerHeight) e.classList.add('in'); });
      document.documentElement.classList.add('js');
      const els = all.filter((e) => !e.classList.contains('in'));
      io?.disconnect();
      io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io?.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
      els.forEach((e) => io!.observe(e));
    };
    run();
    const t = setTimeout(run, 150);
    return () => { clearTimeout(t); io?.disconnect(); };
  }, [path]);
  return null;
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`float-offset-2 fixed bottom-[5.5rem] right-[1.4rem] z-40 grid h-12 w-12 place-items-center rounded-full bg-white text-brand shadow-lg ring-1 ring-blush-200 transition hover:bg-brand hover:text-white ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}>
      <ArrowUp size={20} />
    </button>
  );
}
