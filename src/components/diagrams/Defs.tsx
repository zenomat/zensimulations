export function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`${id}-a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="var(--color-ink-2)" />
      </marker>
      <marker id={`${id}-c`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="var(--color-muted)" />
      </marker>
    </defs>
  );
}

export function Box({ x, y, w, h, title, sub, focus = false }: { x: number; y: number; w: number; h: number; title: string; sub?: string | string[]; focus?: boolean }) {
  const subs = sub === undefined ? [] : Array.isArray(sub) ? sub : [sub];
  const total = 1 + subs.length;
  const startY = y + h / 2 - ((total - 1) * 16) / 2 + 4;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" className={`dg-box${focus ? ' focus' : ''}`} />
      <text x={x + w / 2} y={startY} textAnchor="middle" className="dg-text">{title}</text>
      {subs.map((t, i) => (
        <text key={i} x={x + w / 2} y={startY + 16 * (i + 1)} textAnchor="middle" className="dg-sub">{t}</text>
      ))}
    </g>
  );
}
