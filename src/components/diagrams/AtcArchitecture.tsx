import { ArrowDefs, Box } from './Defs';

// Projects and references as found in the project files of the solution.
export function AtcArchitecture() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 1100 560" role="img" aria-labelledby="aa-t aa-d">
        <title id="aa-t">Software architecture of the ATC simulator</title>
        <desc id="aa-d">A Blazor WebAssembly app runs the simulation in the browser. It references libraries for communications, traffic, infrastructure and simulation, which depend on a domain core. A host serves the app and manages two optional local services, a speech server and a traffic proxy.</desc>
        <ArrowDefs id="aa" />
        <rect x="16" y="16" width="700" height="528" rx="6" className="dg-box" strokeDasharray="5 4" style={{ fill: 'none' }} />
        <text x="32" y="38" className="dg-sub">Runs in the controller&apos;s browser (WebAssembly)</text>
        <Box x={40} y={54} w={652} h={84} title="Atc.Web" sub={['Blazor WebAssembly: map, strips, dialogs, radar window, radio panel, training guide', 'JavaScript modules for map, audio, microphone and hotkeys']} focus />
        {/* Web -> libraries */}
        <path d="M143 138V176" className="dg-line" markerEnd="url(#aa-a)" />
        <path d="M365 138V176" className="dg-line" markerEnd="url(#aa-a)" />
        <path d="M588 138V292" className="dg-line" markerEnd="url(#aa-a)" />
        <Box x={40} y={178} w={206} h={74} title="Communications" sub={['phraseology, pronunciation,', 'radio queue, voice commands']} />
        <Box x={262} y={178} w={206} h={74} title="Traffic" sub={['providers, import,', 'classification, scenarios']} />
        <path d="M143 252V292" className="dg-line" markerEnd="url(#aa-a)" />
        <path d="M365 252V292" className="dg-line" markerEnd="url(#aa-a)" />
        {/* simulation */}
        <rect x="40" y="294" width="428" height="108" rx="4" className="dg-box focus" />
        <text x="254" y="318" textAnchor="middle" className="dg-title">AirportOperations.Simulation</text>
        <text x="254" y="340" textAnchor="middle" className="dg-sub">fixed-step clock, speed and pause</text>
        <text x="254" y="358" textAnchor="middle" className="dg-sub">aircraft state machine, movement, route planner</text>
        <text x="254" y="376" textAnchor="middle" className="dg-sub">tower, arrivals, handovers, ground safety, scoring</text>
        <Box x={484} y={294} w={208} h={108} title="Infrastructure" sub={['airport configuration,', 'graph builder, validator']} />
        {/* to domain */}
        <path d="M254 402V442" className="dg-line" markerEnd="url(#aa-a)" />
        <path d="M520 402V422H200V442" className="dg-line" markerEnd="url(#aa-a)" />
        <path d="M600 402V442" className="dg-line" markerEnd="url(#aa-a)" />
        <Box x={40} y={442} w={320} h={84} title="AirportOperations.Core" sub={['domain: graph, runways, stands,', 'flight state, events, units']} />
        <Box x={372} y={442} w={320} h={84} title="Atc.Core" sub={['airport layout schema, loader,', 'projection, routing graph']} />
        {/* host and services */}
        <Box x={760} y={54} w={320} h={84} title="Atc.Host" sub={['ASP.NET Core host on 127.0.0.1', 'serves the app, controls the services']} focus />
        <path d="M758 96H694" className="dg-line" markerEnd="url(#aa-a)" />
        <text x={726} y={88} textAnchor="middle" className="dg-sub" style={{ fontSize: 11 }}>serves</text>
        <text x={920} y={176} textAnchor="middle" className="dg-sub">optional local services, started by the host</text>
        <Box x={760} y={192} w={320} h={84} title="Atc.SpeechServer" sub={['Windows speech synthesis,', 'offline Whisper recognition (opt-in)']} />
        <Box x={760} y={310} w={320} h={84} title="Atc.TrafficProxy" sub={['fetches public traffic snapshots', 'for the browser (CORS)']} />
        <path d="M692 112H732V232H758" className="dg-ctl" markerEnd="url(#aa-c)" />
        <path d="M692 126H744V352H758" className="dg-ctl" markerEnd="url(#aa-c)" />
        <text x={760} y={430} className="dg-sub" style={{ fontSize: 11.5 }}>Solid lines are project references.</text>
        <text x={760} y={448} className="dg-sub" style={{ fontSize: 11.5 }}>Dashed lines are HTTP calls from the browser app.</text>
      </svg>
    </div>
  );
}
