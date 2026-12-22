import { ChevronDown } from 'lucide-react';
import { faqs } from '@/data/faq';
import { JsonLd } from './seo';

export function Faq({ area }: { area?: string }) {
  const items = faqs(area);
  return (
    <section className="container mt-16 md:mt-20 reveal">
      <h2 className="h-section">Frequently Asked Questions</h2>
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((f) => (
          <details key={f.q} className="card group p-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
              {f.q}<ChevronDown size={18} className="shrink-0 text-brand transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
    </section>
  );
}
