import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, X, Maximize2 } from 'lucide-react';
import { img, shot as getShot, shotsOf, type Shot } from '../data/media';

interface Ctx { open: (id: string) => void }
const LightboxContext = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LightboxContext);

const ZOOMS = [1, 1.5, 2, 3, 4];

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const [list, setList] = useState<Shot[]>([]);
  const [zoomIdx, setZoomIdx] = useState(0);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; sl: number; st: number } | null>(null);

  const open = useCallback((id: string) => {
    const group = shotsOf(getShot(id).folder);
    const i = group.findIndex((s) => s.id === id);
    if (i < 0) return;
    setList(group);
    lastFocus.current = document.activeElement as HTMLElement;
    setZoomIdx(0);
    setIndex(i);
  }, []);
  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus?.();
  }, []);
  const go = useCallback((d: number) => {
    if (!list.length) return;
    setZoomIdx(0);
    setIndex((i) => (i === null ? i : (i + d + list.length) % list.length));
  }, [list.length]);
  const zoom = useCallback((d: number) => setZoomIdx((z) => Math.min(ZOOMS.length - 1, Math.max(0, z + d))), []);

  useEffect(() => {
    if (index === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === '+' || e.key === '=') zoom(1);
      else if (e.key === '-') zoom(-1);
      else if (e.key === '0') setZoomIdx(0);
      else if (e.key === 'Tab') {
        const nodes = document.querySelectorAll<HTMLElement>('.lightbox button');
        if (!nodes.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [index, close, go, zoom]);

  const s = index === null ? null : list[index];
  const z = ZOOMS[zoomIdx];

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {s && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Screenshot viewer: ${s.title}`}>
          <div className="lb-bar">
            <span className="count" aria-live="polite">{index! + 1} of {list.length}</span>
            <div className="tools">
              <button type="button" className="icon-btn" aria-label="Zoom out" onClick={() => zoom(-1)} disabled={zoomIdx === 0}><Minus size={18} aria-hidden="true" /></button>
              <button type="button" className="icon-btn" aria-label="Fit to screen" onClick={() => setZoomIdx(0)} disabled={zoomIdx === 0}><Maximize2 size={18} aria-hidden="true" /></button>
              <button type="button" className="icon-btn" aria-label="Zoom in" onClick={() => zoom(1)} disabled={zoomIdx === ZOOMS.length - 1}><Plus size={18} aria-hidden="true" /></button>
              <button ref={closeRef} type="button" className="icon-btn" aria-label="Close viewer" onClick={close}><X size={18} aria-hidden="true" /></button>
            </div>
          </div>
          <div
            ref={stageRef}
            className="lb-stage"
            data-zoom={z > 1}
            onPointerDown={(e) => { const el = stageRef.current!; drag.current = { x: e.clientX, y: e.clientY, sl: el.scrollLeft, st: el.scrollTop }; }}
            onPointerMove={(e) => { const d = drag.current; if (!d || z === 1) return; const el = stageRef.current!; el.scrollLeft = d.sl - (e.clientX - d.x); el.scrollTop = d.st - (e.clientY - d.y); }}
            onPointerUp={() => { drag.current = null; }}
            onPointerLeave={() => { drag.current = null; }}
          >
            <img
              src={img(s.id)}
              alt={s.alt}
              draggable={false}
              style={z > 1 ? ({ ['--lb-w' as string]: `${z * 100}%`, width: `${z * 100}%`, maxWidth: 'none', maxHeight: 'none' }) : undefined}
              onClick={() => setZoomIdx((v) => (v === 0 ? 2 : 0))}
            />
            <button type="button" className="icon-btn lb-nav prev" aria-label="Previous screenshot" onClick={() => go(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="icon-btn lb-nav next" aria-label="Next screenshot" onClick={() => go(1)}><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
          <div className="lb-caption">
            <strong>{s.title}</strong>
            <span>{s.caption}</span>
            <span>Arrow keys change image. Plus and minus zoom, 0 fits to screen, Escape closes.</span>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
