'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyButton({ text, label = 'Copy address' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800); } catch {} }}
      className="inline-flex items-center gap-1.5 rounded-full border border-blush-200 px-4 py-2 text-xs font-semibold text-ink transition hover:border-brand hover:text-brand">
      {done ? <><Check size={14} className="text-green-600" />Copied!</> : <><Copy size={14} />{label}</>}
    </button>
  );
}
