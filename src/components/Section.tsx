import type { ReactNode } from 'react';

export function Section({ id, num, title, intro, children }: { id?: string; num?: string; title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={id ? `${id}-h` : undefined}>
      <div className="container">
        <div className="section-head">
          {num && <span className="num" aria-hidden="true">{num}</span>}
          <h2 id={id ? `${id}-h` : undefined}>{title}</h2>
          {intro && <div className="intro">{intro}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function TitleBlock({ items }: { items: { k: string; v: ReactNode }[] }) {
  return (
    <dl className="title-block">
      {items.map((i) => (
        <div key={i.k}><dt>{i.k}</dt><dd>{i.v}</dd></div>
      ))}
    </dl>
  );
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tag-list" aria-label="Technologies">{items.map((t) => <li className="tag" key={t}>{t}</li>)}</ul>;
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Table, scrollable">
      <table className="spec">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
