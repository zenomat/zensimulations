import { img, shot, thumb } from '../data/media';
import { useLightbox } from './Lightbox';

// A real application screenshot that opens in the fullscreen viewer.
export function Figure({ id, caption, className, full = false, priority = false }: { id: string; caption?: string | false; className?: string; full?: boolean; priority?: boolean }) {
  const { open } = useLightbox();
  const s = shot(id);
  return (
    <figure className={`fig ${className ?? ''}`}>
      <button type="button" className="fig-btn" onClick={() => open(id)} aria-label={`Open fullscreen: ${s.title}`}>
        <img
          src={full ? img(id) : thumb(id)}
          srcSet={full ? undefined : `${thumb(id)} 640w, ${img(id)} 1920w`}
          sizes={full ? undefined : '(min-width: 960px) 600px, 100vw'}
          alt={s.alt}
          width={1920}
          height={1080}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </button>
      {caption !== false && <figcaption>{caption ?? s.caption}</figcaption>}
    </figure>
  );
}
