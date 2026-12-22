import { ArrowDefs, Box } from './Defs';

// Data flow documented in docs/OPCUA.md: one timer pushes changed values; writes are validated, queued and executed through the same engine command path as the UI.
export function OpcUaFlow() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 1100 400" role="img" aria-labelledby="ou-t ou-d">
        <title id="ou-t">OPC UA data and command flow</title>
        <desc id="ou-d">The simulation engine feeds an immutable snapshot in PlantSession. The Blazor UI, the digital twins and the OPC UA server all read that snapshot. OPC UA clients read telemetry nodes and write command nodes, which pass through a command gateway into the same engine command path used by the operator interface.</desc>
        <ArrowDefs id="ou" />
        <Box x={20} y={150} w={170} h={76} title="Simulation engine" sub={['100 ms fixed step', 'interlocks and permissives']} focus />
        <Box x={250} y={150} w={170} h={76} title="PlantSession" sub={['immutable PlantSnapshot', 'single controlling session']} focus />
        <path d="M190 188H248" className="dg-line" markerEnd="url(#ou-a)" />
        {/* readers */}
        <Box x={480} y={20} w={190} h={52} title="Blazor operator UI" sub="classic screens" />
        <Box x={480} y={90} w={190} h={52} title="Digital twins" sub="2D and 3D, read only" />
        <path d="M420 170L470 50" className="dg-line" markerEnd="url(#ou-a)" />
        <path d="M420 178L470 116" className="dg-line" markerEnd="url(#ou-a)" />
        <Box x={480} y={160} w={190} h={64} title="OPC UA server" sub={['one 250 ms timer, changed', 'values only, no polling']} focus />
        <path d="M420 190H478" className="dg-line" markerEnd="url(#ou-a)" />
        <Box x={730} y={160} w={170} h={64} title="Node tree" sub={['PowerPlant.Units.G1...', 'Plant.*, Solar.*']} />
        <path d="M670 192H728" className="dg-line" markerEnd="url(#ou-a)" />
        <Box x={950} y={160} w={130} h={64} title="OPC UA client" sub="anonymous: read only" />
        <path d="M900 192H948" className="dg-line" markerEnd="url(#ou-a)" />
        {/* command path */}
        <Box x={730} y={290} w={170} h={64} title="Command nodes" sub={['pulse and setpoint,', 'user-name sessions']} />
        <path d="M1015 224V322H902" className="dg-line" markerEnd="url(#ou-a)" />
        <text x="1022" y="290" className="dg-sub">write</text>
        <Box x={480} y={290} w={190} h={64} title="PlantCommandGateway" sub={['validate, enqueue,', 'worker executes']} />
        <path d="M730 322H672" className="dg-line" markerEnd="url(#ou-a)" />
        <path d="M480 322H335V228" className="dg-line" markerEnd="url(#ou-a)" />
        <text x="345" y="290" className="dg-sub">PlantSession.Execute</text>
        <text x="20" y="384" className="dg-sub">Accepted or rejected with the engine&apos;s reason in Commands.LastResult; the node returns to false after about 250 ms.</text>
      </svg>
    </div>
  );
}
