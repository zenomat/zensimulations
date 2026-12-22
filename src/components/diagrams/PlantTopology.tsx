import { ArrowDefs, Box } from './Defs';

// Topology as documented in the simulator (docs/MODEL.md, PHASE1_MULTI_UNIT.md, SOLAR.md) and seen in the plant overview.
export function PlantTopology() {
  const rows = [
    { y: 70, t: 'T1', g: 'G1', mw: '300 MW', b: '52G1' },
    { y: 190, t: 'T2', g: 'G2', mw: '300 MW', b: '52G2' },
    { y: 310, t: 'T3', g: 'G3', mw: '100 MW', b: '52G3' },
  ];
  const intakes = [
    { y: 84, n: 'I1', e: '985 m' },
    { y: 204, n: 'I2', e: '975 m' },
    { y: 324, n: 'I3', e: '955 m' },
  ];
  return (
    <div>
      <div className="diagram">
        <svg viewBox="0 0 1100 560" role="img" aria-labelledby="pt-t pt-d">
          <title id="pt-t">Hydroelectric plant topology</title>
          <desc id="pt-d">Water flows from the reservoir through three intakes, a common manifold and a main penstock to three Francis turbines, then to a tailrace. Each turbine drives a generator connected by a breaker to a 15.75 kV bus and the main transformer T1 to the 420 kV grid. A solar plant connects separately to the 420 kV grid through its own 22/420 kV transformer.</desc>
          <ArrowDefs id="pt" />
          {/* reservoir */}
          <rect x="16" y="60" width="110" height="340" rx="4" className="dg-box" />
          <text x="71" y="210" textAnchor="middle" className="dg-text">Reservoir</text>
          <text x="71" y="228" textAnchor="middle" className="dg-sub">full supply</text>
          <text x="71" y="244" textAnchor="middle" className="dg-sub">1000 m a.s.l.</text>
          {/* intakes */}
          {intakes.map((i) => (
            <g key={i.n}>
              <path d={`M126 ${i.y + 22}H180`} className="dg-water" />
              <Box x={180} y={i.y} w={110} h={44} title={`${i.n} gate`} sub={`centre line ${i.e}`} />
              <path d={`M290 ${i.y + 22}H340`} className="dg-water" />
            </g>
          ))}
          <path d="M340 106V346" className="dg-water" />
          <text x="340" y="52" textAnchor="middle" className="dg-sub">common manifold</text>
          <path d="M340 226H430" className="dg-water" />
          <text x="385" y="210" textAnchor="middle" className="dg-sub">main penstock</text>
          <path d="M430 106V346" className="dg-water" />
          {/* units */}
          {rows.map((r) => (
            <g key={r.t}>
              <path d={`M430 ${r.y + 36}H470`} className="dg-water" />
              <Box x={470} y={r.y} w={120} h={72} title={`${r.t} Francis`} sub={['turbine', 'governor']} focus />
              <path d={`M590 ${r.y + 36}H630`} className="dg-line" strokeWidth="5" />
              <Box x={630} y={r.y} w={120} h={72} title={`${r.g} generator`} sub={[r.mw, 'exciter and AVR']} focus />
              <path d={`M750 ${r.y + 36}H790`} className="dg-elec" />
              <rect x={790} y={r.y + 26} width="20" height="20" className="dg-fill-paper" stroke="var(--color-ink-2)" strokeWidth="1.5" />
              <text x={800} y={r.y + 16} textAnchor="middle" className="dg-sub">{r.b}</text>
              <path d={`M810 ${r.y + 36}H850`} className="dg-elec" />
              <path d={`M530 ${r.y + 72}V420`} className="dg-water-thin" />
            </g>
          ))}
          {/* bus */}
          <path d="M850 106V346" className="dg-elec" strokeWidth="5" />
          <text x="850" y="52" textAnchor="middle" className="dg-text">15.75 kV bus</text>
          {/* transformer */}
          <path d="M850 226H910" className="dg-elec" />
          <circle cx="928" cy="226" r="20" className="dg-box" />
          <circle cx="950" cy="226" r="20" className="dg-box" />
          <text x="939" y="272" textAnchor="middle" className="dg-text">T1</text>
          <text x="939" y="289" textAnchor="middle" className="dg-sub">820 MVA</text>
          <text x="939" y="305" textAnchor="middle" className="dg-sub">15.75 / 420 kV</text>
          <path d="M970 226H1050V120" className="dg-hv" />
          {/* grid */}
          <Box x={990} y={60} w={100} h={60} title="420 kV grid" sub="external" />
          {/* tailrace */}
          <path d="M470 420H750" className="dg-water" />
          <text x="610" y="446" textAnchor="middle" className="dg-text">Draft tubes and tailrace</text>
          {/* aux */}
          <rect x="430" y="470" width="360" height="64" rx="4" className="dg-box" strokeDasharray="5 4" />
          <text x="610" y="496" textAnchor="middle" className="dg-text">Cooling water and lubrication</text>
          <text x="610" y="514" textAnchor="middle" className="dg-sub">pumps P1 to P3, heat exchanger, lube and jacking oil</text>
          <path d="M610 470V456" className="dg-ctl" />
          {/* solar */}
          <Box x={820} y={430} w={210} h={72} title="Solar plant" sub={['PV field, inverters,', '22 kV bus, 22 / 420 kV transformer']} />
          <path d="M1030 466H1050V120" className="dg-hv" />
        </svg>
      </div>
      <div className="dg-legend" aria-hidden="true">
        <span><i style={{ borderColor: 'var(--color-accent)' }} />Water</span>
        <span><i style={{ borderColor: 'var(--color-warn)' }} />Generator voltage</span>
        <span><i style={{ borderColor: 'var(--color-cyan)' }} />420 kV</span>
        <span><i style={{ borderColor: 'var(--color-muted)', borderTopStyle: 'dashed' }} />Auxiliary systems</span>
      </div>
    </div>
  );
}
