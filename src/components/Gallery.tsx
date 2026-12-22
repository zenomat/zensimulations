import { useState } from 'react';
import { useLightbox } from './Lightbox';
import { thumb, type Shot } from '../data/media';

export function Gallery({ shots, categories }: { shots: Shot[]; categories: readonly string[] }) {
  const [cat, setCat] = useState<string>('All');
  const { open } = useLightbox();
  const list = shots.filter((s) => cat === 'All' || s.category === cat);
  return (
    <>
      <div className="gallery-filter" role="group" aria-label="Filter screenshots by category">
        {['All', ...categories].map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c} ({c === 'All' ? shots.length : shots.filter((s) => s.category === c).length})
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {list.map((s) => (
          <figure className="gallery-item" key={s.id}>
            <button type="button" className="fig-btn" onClick={() => open(s.id)} aria-label={`Open fullscreen: ${s.title}`}>
              <img src={thumb(s.id)} alt={s.alt} width={640} height={360} loading="lazy" decoding="async" />
            </button>
            <figcaption>{s.title}<span>{s.category}, {s.theme} theme</span></figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
