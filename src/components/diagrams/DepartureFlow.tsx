import { ArrowDefs } from './Defs';

// Departure workflow as exercised in the running simulator: pilot state on top, controller action below.
const steps = [
  { s: 'Awaiting pushback', a: 'Approve pushback' },
  { s: 'Pushing back', a: 'automatic' },
  { s: 'Awaiting taxi', a: 'Approve taxi' },
  { s: 'Taxiing', a: 'Change route, Hold' },
  { s: 'Holding short', a: 'Hand over to Tower' },
  { s: 'Awaiting Tower', a: 'Clear line up' },
  { s: 'Lined up', a: 'Cleared for takeoff' },
  { s: 'Taking off', a: 'automatic' },
];

export function DepartureFlow() {
  const w = 122, gap = 18, x0 = 16;
  return (
    <div className="diagram">
      <svg viewBox="0 0 1160 230" role="img" aria-labelledby="df-t df-d">
        <title id="df-t">Departure workflow</title>
        <desc id="df-d">Eight states from awaiting pushback to taking off. Ground handles the first five, Tower the last three. Each state lists the controller action.</desc>
        <ArrowDefs id="df" />
        <rect x={x0} y="14" width={5 * w + 4 * gap} height="26" rx="4" className="dg-box" />
        <text x={x0 + (5 * w + 4 * gap) / 2} y="32" textAnchor="middle" className="dg-title">Ground</text>
        <rect x={x0 + 5 * (w + gap)} y="14" width={3 * w + 2 * gap} height="26" rx="4" className="dg-box focus" />
        <text x={x0 + 5 * (w + gap) + (3 * w + 2 * gap) / 2} y="32" textAnchor="middle" className="dg-title">Tower</text>
        {steps.map((st, i) => {
          const x = x0 + i * (w + gap);
          return (
            <g key={st.s}>
              <rect x={x} y="64" width={w} height="56" rx="4" className="dg-box" />
              <text x={x + w / 2} y="88" textAnchor="middle" className="dg-text">{st.s}</text>
              <text x={x + w / 2} y="106" textAnchor="middle" className="dg-sub">pilot state</text>
              <rect x={x} y="140" width={w} height="64" rx="4" className="dg-fill-paper" stroke="var(--color-accent)" strokeWidth="1.5" />
              <text x={x + w / 2} y="168" textAnchor="middle" className="dg-text" style={{ fontSize: 12 }}>{st.a}</text>
              <text x={x + w / 2} y="188" textAnchor="middle" className="dg-sub">{st.a === 'automatic' ? 'no action needed' : 'controller'}</text>
              <path d={`M${x + w / 2} 120V140`} className="dg-ctl" />
              {i < steps.length - 1 && <path d={`M${x + w} 92H${x + w + gap}`} className="dg-line" markerEnd="url(#df-a)" />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
