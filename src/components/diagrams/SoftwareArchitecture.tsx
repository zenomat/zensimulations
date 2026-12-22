import { ArrowDefs, Box } from './Defs';

// Project layering as found in the solution (src/PowerPlantOperator.*) and docs/OPCUA.md.
export function SoftwareArchitecture() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 1100 560" role="img" aria-labelledby="sa-t sa-d">
        <title id="sa-t">Software architecture of the simulator</title>
        <desc id="sa-d">Five projects with downward dependencies. Web and OpcUa depend on Application, which depends on Simulation, which depends on Domain. Browsers connect to Web, OPC UA clients connect to OpcUa.</desc>
        <ArrowDefs id="sa" />
        {/* clients */}
        <Box x={40} y={20} w={470} h={58} title="Browser" sub="classic SCADA UI, 2D twin, 3D twin (Three.js)" />
        <Box x={590} y={20} w={470} h={58} title="OPC UA clients" sub="for example UaExpert; Ignition connection documented" />
        <path d="M275 78V120" className="dg-ctl" markerEnd="url(#sa-c)" />
        <path d="M825 78V120" className="dg-ctl" markerEnd="url(#sa-c)" />
        {/* web + opcua */}
        <Box x={40} y={122} w={470} h={92} title="PowerPlantOperator.Web" sub={['Blazor Web App, interactive server rendering', 'Razor components, SVG and CSS, JavaScript modules, CCTV, sound']} focus />
        <Box x={590} y={122} w={470} h={92} title="PowerPlantOperator.OpcUa" sub={['hosted OPC UA server, node manager,', 'command gateway, tag and command catalogues']} focus />
        <path d="M275 214V260" className="dg-line" markerEnd="url(#sa-a)" />
        <path d="M825 214V260" className="dg-line" markerEnd="url(#sa-a)" />
        {/* application */}
        <rect x="40" y="262" width="1020" height="104" rx="4" className="dg-box focus" />
        <text x="550" y="286" textAnchor="middle" className="dg-title">PowerPlantOperator.Application</text>
        {['PlantSession and immutable PlantSnapshot', 'Command service', 'Market and settlement', 'Solar plant service', 'Plant state and SQLite snapshots', 'Trends and alarms feed'].map((t, i) => (
          <g key={t}>
            <rect x={56 + (i % 3) * 332} y={298 + Math.floor(i / 3) * 32} width="316" height="26" rx="3" className="dg-fill-paper" stroke="var(--color-rule)" />
            <text x={56 + (i % 3) * 332 + 158} y={316 + Math.floor(i / 3) * 32} textAnchor="middle" className="dg-sub" style={{ fill: 'var(--color-ink-2)' }}>{t}</text>
          </g>
        ))}
        <path d="M550 366V404" className="dg-line" markerEnd="url(#sa-a)" />
        {/* simulation */}
        <rect x="40" y="406" width="1020" height="70" rx="4" className="dg-box focus" />
        <text x="550" y="428" textAnchor="middle" className="dg-title">PowerPlantOperator.Simulation: fixed 100 ms step, no UI, no wall clock</text>
        <text x="550" y="452" textAnchor="middle" className="dg-sub">Hydraulics · Turbine · Generator · Grid · Thermal · Lubrication · Jacking oil · Protection · Maintenance · Reliability · Solar</text>
        <path d="M550 476V500" className="dg-line" markerEnd="url(#sa-a)" />
        {/* domain */}
        <Box x={40} y={502} w={1020} h={48} title="PowerPlantOperator.Domain" sub="enums, configuration, immutable snapshots" />
      </svg>
    </div>
  );
}
