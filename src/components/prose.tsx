export type Block = { h?: string; p?: string | string[]; list?: string[] };

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-dk">
      {blocks.map((b, i) => (
        <div key={i}>
          {b.h && <h2>{b.h}</h2>}
          {(Array.isArray(b.p) ? b.p : b.p ? [b.p] : []).map((t) => <p key={t}>{t}</p>)}
          {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
        </div>
      ))}
    </div>
  );
}
