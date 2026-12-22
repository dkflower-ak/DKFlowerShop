import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd, breadcrumb } from './seo';

export function Breadcrumbs({ items, schema = true, className = '' }: { items: [string, string][]; schema?: boolean; className?: string }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1 text-xs text-muted ${className}`}>
        {items.map(([name, href], i) => (
          <span key={href} className="inline-flex items-center gap-1">
            {i > 0 && <ChevronRight size={12} />}
            {i < items.length - 1 ? <Link href={href} className="hover:text-brand">{name}</Link> : <span className="text-ink" aria-current="page">{name}</span>}
          </span>
        ))}
      </nav>
      {schema && <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumb(items) }} />}
    </>
  );
}
