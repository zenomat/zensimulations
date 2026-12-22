import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Circle } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Section, Table, Tags, TitleBlock } from '../components/Section';
import { Figure } from '../components/Figure';
import { Gallery } from '../components/Gallery';
import { PlantTopology } from '../components/diagrams/PlantTopology';
import { SoftwareArchitecture } from '../components/diagrams/SoftwareArchitecture';
import { OpcUaFlow } from '../components/diagrams/OpcUaFlow';
import { categories, shots } from '../data/hydropower';
import { findProject } from '../data/projects';

const project = findProject('hydroelectric-power-plant-simulator')!;

const toc = [
  ['overview', 'Overview'],
  ['architecture', 'Plant architecture'],
  ['simulation', 'Simulation'],
  ['twins', 'Digital twins'],
  ['connectivity', 'Connectivity'],
  ['scenarios', 'Scenarios'],
  ['software', 'Software'],
  ['decisions', 'Decisions'],
  ['gallery', 'Gallery'],
  ['roadmap', 'Roadmap'],
];

function Scenario({ title, children, figure }: { title: string; children: ReactNode; figure: ReactNode }) {
  return (
    <div className="decision" style={{ alignItems: 'start' }}>
      <div style={{ gridColumn: '1 / span 5', display: 'grid', gap: 12, alignContent: 'start' }} className="scenario-text">
        <h3 style={{ fontSize: 'var(--text-xl)' }}>{title}</h3>
        <div className="d-body" style={{ gridColumn: 'auto' }}>{children}</div>
      </div>
      <div style={{ gridColumn: '7 / span 6' }} className="scenario-fig">{figure}</div>
    </div>
  );
}

const Item = ({ icon: Icon, children }: { icon: typeof Circle; children: ReactNode }) => (
  <li><Icon aria-hidden="true" />{children}</li>
);

export default function Hydropower() {
  return (
    <>
      <Seo title={project.title} description={project.metaDescription} />

      {/* hero */}
      <div className="container page-top">
        <p className="small"><Link className="link-quiet" style={{ minHeight: 32 }} to="/projects">All projects</Link></p>
        <h1 className="page-title" style={{ marginTop: 12, maxWidth: '16ch' }}>{project.title}</h1>
        <p className="lead" style={{ marginTop: 20 }}>
          An independent engineering simulation under active development. It models a three-unit hydroelectric station from reservoir to grid, with operator interfaces, 2D and 3D digital twins and an OPC UA server.
        </p>
        <div style={{ marginTop: 28 }}>
          <TitleBlock items={[
            { k: 'Status', v: <span className="status-ok"><CheckCircle2 aria-hidden="true" />In active development</span> },
            { k: 'Category', v: project.category },
            { k: 'Type', v: 'Independent engineering project' },
            { k: 'Technology', v: <Tags items={project.stack} /> },
          ]} />
        </div>
        <nav className="toc" aria-label="On this page">
          {toc.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
        </nav>
        <div style={{ marginTop: 32 }}>
          <Figure id="plant-overview" full priority caption="Plant overview, captured from the running application. Two of three units are generating; the simulation was paused for capture." />
        </div>
      </div>

      <Section id="overview" num="01" title="Overview">
        <div className="split">
          <div className="a"><p className="lead">The simulator explores how software can model, visualise and coordinate the operation of a complex hydroelectric facility.</p></div>
          <div className="b prose">
            <p>Water, machines, electricity and operators depend on one another. Reservoir level and intake gates set the water available. Penstock flow and guide vane position set turbine power. The generator turns that into electrical power only after it has been synchronised and its breaker closed. Cooling, lubrication and a transformer constrain how long the plant can run at a given load.</p>
            <p>The simulator keeps those relationships explicit. An operator starts units, synchronises them, loads them and responds to alarms and faults, while a separate engine decides what physically follows. It is an engineering-inspired training simulation, not a certified industrial system, and none of its models is validated against measured plant data.</p>
          </div>
        </div>
      </Section>

      <Section id="architecture" num="02" title="Plant architecture" intro="The topology the simulator implements, from the reservoir to the 420 kV grid. Elevations and ratings are labelled demonstration values.">
        <PlantTopology />
        <div style={{ marginTop: 40 }}>
          <Table
            head={['Subsystem', 'What is implemented']}
            rows={[
              ['Reservoir and intakes', 'Mass balance for the reservoir. Three intakes, I1, I2 and I3 at 985, 975 and 955 m, each with its own gate moving at 5 % per second, submergence-based availability and a low-submergence alarm.'],
              ['Manifold and main penstock', 'Flow shared over the intakes in proportion to capacity, a penstock capacity limit, and gross head, net head and friction loss reported as diagnostics.'],
              ['Francis turbines T1 to T3', 'Linearised torque, guide vane position, a governor with speed and power modes, start permissives, trip handling and runaway at about 1.7 times nominal speed.'],
              ['Generators G1 to G3', 'Units of 300, 300 and 100 MW with a first-order exciter and AVR, reactive power on a strong grid, synchronisation with an ANSI 25 check and breakers 52G1 to 52G3.'],
              ['Draft tubes and tailrace', 'Shown in the water system and the 3D twin. The tailrace elevation is derived from the rated net head.'],
              ['Cooling and lubrication', 'Cooling pumps P1 to P3 as lead, lag and standby, a heat exchanger, per-unit air and oil coolers, lube oil, and jacking oil at the Medium realism level.'],
              ['Transformer and switchyard', 'Main transformer T1 (820 MVA, 15.75 / 420 kV) with a thermal model and two fan banks. In the 3D twin the 420 kV switchgear is drawn for visualisation only.'],
              ['External grid', 'A 420 kV, 50 Hz source that can be available or lost, with consumer demand scenarios for grid balance and market accounting.'],
              ['Solar generation', 'A 100 MWp plant of ten blocks with inverters, block transformers, a 22 kV bus and a 22 / 420 kV transformer, a weather model, and a guarded connect and disconnect sequence.'],
            ]}
          />
        </div>
      </Section>

      <Section id="simulation" num="03" title="Real-time simulation" intro="A deterministic engine advances the whole plant in fixed 100 ms steps. Simulation speed can be paused or raised without changing results.">
        <div className="split">
          <div className="a">
            <h3 className="sub-head">Hydraulic part of each step</h3>
            <ol className="steps">
              <li><span><b>Intake submergence</b> is updated. Each intake capacity is design flow times gate factor times availability.</span></li>
              <li><span><b>Supply limit</b> is the smallest of penstock capacity, summed intake capacity and the stored volume plus inflow. Unit demand is scaled to fit.</span></li>
              <li><span><b>Units step</b>, and the limit is enforced again on the resulting flows.</span></li>
              <li><span><b>Manifold balance</b> splits total flow over the intakes.</span></li>
              <li><span><b>Reservoir</b> mass balance is integrated once, and the gates move.</span></li>
            </ol>
          </div>
          <div className="b">
            <Table
              head={['Behaviour', 'How it works']}
              rows={[
                ['Equipment states', 'Each unit moves through a state machine (for example Stopped, ReadyToStart, Synchronizing, Generating and tripped). Commands are checked against permissives and interlocks.'],
                ['Operator commands', 'One command path serves the interface and OPC UA. A rejected command returns the engine\'s own reason.'],
                ['Alarms', 'Condition-driven with warning and critical levels. Acknowledging an alarm does not clear it.'],
                ['Failure propagation', 'A thermal trip is latched and raises a unit trip, so the breaker, excitation and guide vanes follow the normal shutdown. A transformer trip opens T1. A gate fault closes only that gate.'],
                ['Degradation', 'Heat exchanger fouling, blocked radiators, pump and fan failures, sensor faults and oil leaks degrade equipment. Reliability profiles scale ageing and work.'],
                ['Maintenance effects', 'Repairs take time and cost money. Some require isolation of the equipment. Downtime and lost production are accounted.'],
              ]}
            />
          </div>
        </div>
        <div className="note" style={{ marginTop: 40 }}>
          <strong>Approximations, stated.</strong> Turbine torque is linearised and the head law is 0.9 + 0.1 times reservoir level. The exciter is first order. Thermal behaviour uses lumped heat balances. Water hammer, pressure transients and detailed protection relays are not modelled. The values are training calibrations, not manufacturer data.
        </div>
      </Section>

      <Section id="twins" num="04" title="Digital twins" intro="Two twins read the same live plant state as the operator screens. Selecting equipment inspects it; it never issues a command.">
        <div className="fig-grid">
          <Figure className="s6" id="twin-advanced" />
          <Figure className="s6" id="twin-3d-overview" />
          <Figure className="s4" id="twin-3d-powerhouse" />
          <Figure className="s4" id="twin-3d-hydraulic" />
          <Figure className="s4" id="twin-3d-electrical" />
        </div>
        <div className="split" style={{ marginTop: 48 }}>
          <div className="a">
            <h3 className="sub-head">2D twin</h3>
            <p className="muted small">A cutaway of the dam and powerhouse with equipment hotspots, SCADA side panels, simulated CCTV and pan and zoom. Values the model does not provide, such as spillway discharge, show as N/A or not configured, never as an invented number.</p>
          </div>
          <div className="b">
            <h3 className="sub-head">3D twin</h3>
            <p className="muted small">A Three.js scene with Live and Demo modes, seven viewpoints, five visualisation modes (exterior, cutaway, hydraulic, powerhouse and electrical), solid, transparent and sectioned rendering, live measurements and alarm markers. Live mode is read only. Frames arrive every 250 ms through one pipeline: provider, snapshot, state mapper, scene. Animations freeze when the simulation is paused or data goes stale.</p>
          </div>
        </div>
      </Section>

      <Section id="connectivity" num="05" title="Industrial connectivity" intro="An embedded OPC UA server publishes plant telemetry and accepts a small set of authenticated commands. It is separate from the simulation logic.">
        <OpcUaFlow />
        <div style={{ marginTop: 40 }}>
          <Table
            head={['Node group', 'Examples', 'Access']}
            rows={[
              ['Reservoir, Intake, Turbine, Generator', <><code>Turbine.SpeedRPM</code>, <code>Generator.ActivePowerMW</code>, <code>Reservoir.LevelPercent</code></>, 'Read only'],
              ['Synchronization, Breaker52G', <><code>Synchronization.PhaseAngleDifferenceDeg</code>, <code>AllConditionsSatisfied</code></>, 'Read only'],
              ['Units.G1 to G3', <>Per-unit turbine, generator, auxiliaries, cooling, lubrication, thermal protection and statistics</>, 'Read only'],
              ['Plant, Intakes, Solar', <><code>Plant.TotalActivePowerMW</code>, <code>Intakes.I1.GatePositionPercent</code>, <code>PowerPlant.Solar.*</code></>, 'Read only'],
              ['Commands', <><code>Commands.Intakes.I1.Open</code>, <code>Commands.Units.G2.StartTurbine</code>, <code>Commands.Units.G2.LoadSetpointMW</code></>, 'Write, user-name sessions only'],
            ]}
          />
        </div>
        <div className="split" style={{ marginTop: 40 }}>
          <div className="a prose">
            <h3 className="sub-head">Separation of concerns</h3>
            <p>The server reads the same immutable snapshot as the interface and pushes changed values on one timer. There is no second simulation and no per-tag polling. A write is validated, queued and executed through the same engine call as the matching button, so interlocks and equipment speeds apply unchanged.</p>
          </div>
          <div className="b prose">
            <h3 className="sub-head">Verified, and not yet verified</h3>
            <p>An integration test starts the real server in process and connects with the OPC Foundation client: browse, data types, read-only enforcement, subscriptions, pause, reset and concurrent clients.</p>
            <p>The connection recipe for Ignition 8.3 is documented. A working Ignition project is not part of the repository, so this page does not present that integration as completed. The server has no methods, alarms and conditions or historical access.</p>
          </div>
        </div>
      </Section>

      <Section id="scenarios" num="06" title="Operational scenarios" intro="Scenarios come from the failure catalogue and the operator screens. Each one below exists in the application.">
        <div className="decisions">
          <Scenario
            title="Transformer cooling failure"
            figure={<Figure id="electrical-grid" />}
          >
            <p>A fan bank on transformer T1 fails during generation. Oil and winding temperatures rise. The operator has to notice the warning, reduce load, arrange a repair and watch the trend. If the temperature keeps rising, the protection trips T1 and the units disconnect from the grid.</p>
            <p><b>Calibration, documented and covered by scenario tests, at 650 MW setpoints:</b> losing one bank gives a warning after about 3.1 minutes, critical after 5.1 and a trip after 8.4. Reducing to about 480 MW after the warning peaks at 86 °C and recovers to 73 °C without a trip.</p>
            <p className="xs muted">The screenshot shows the cooling monitor in normal operation. Screenshots of the failure stages have not been captured.</p>
          </Scenario>
          <Scenario title="Generator synchronisation" figure={<Figure id="synchronization" />}>
            <p>Before the breaker may close, frequency, voltage and phase differences must be inside limits. The ANSI 25 check runs when the command is given and again at the instant of closing. The synchroscope and waveform scope show the same state the check evaluates.</p>
          </Scenario>
          <Scenario title="Cooling and lubrication faults" figure={<Figure id="thermal-cooling" />}>
            <p>Training faults include cooling pump failure, heat exchanger fouling, lube pump failure, a stuck cooling valve, a failed temperature sensor and high generator load. Faults only degrade equipment. A failed sensor shows no value and a quality flag instead of a fake number. Trips are latched and cannot be reset while the cause persists.</p>
          </Scenario>
          <Scenario title="Grid demand and market" figure={<Figure id="grid-consumers" />}>
            <p>Demand scenarios of 290, 430, 600 and 800 MW change the balance between generation, import and export. Energy and revenue are settled per simulation step on delivered energy, so pausing stops accounting and acceleration cannot distort it. Prices are synthetic.</p>
          </Scenario>
          <Scenario title="Solar integration" figure={<Figure id="solar-plant" />}>
            <p>The solar plant starts disconnected. Connecting checks permissives, closes breaker 52S, energises the 22 kV bus, synchronises the inverters and ramps up. A trip is immediate, a grid loss trips the plant (anti-islanding), and nothing reconnects automatically. The capture shows the disconnected state.</p>
          </Scenario>
          <Scenario title="Maintenance and failures" figure={<Figure id="failure-simulator" />}>
            <p>Each catalogue failure lists physical consequences, alarms, protection actions, related maintenance and the recommended operator response. The maintenance register tracks overdue tasks, work orders, costs and downtime.</p>
          </Scenario>
        </div>
      </Section>

      <Section id="software" num="07" title="Software architecture" intro="A layered .NET solution. Projects reference each other in one direction only.">
        <SoftwareArchitecture />
        <div style={{ marginTop: 40 }}>
          <Table
            head={['Concern', 'How it is handled']}
            rows={[
              ['Simulation engine', 'Own project, fixed 100 ms step, no randomness, no UI dependency. Time is steps multiplied by step length.'],
              ['Domain models', 'Enumerations, configuration and immutable snapshots. Each model can capture and restore its own state.'],
              ['Equipment state', 'PlantSession owns the engine and publishes an immutable PlantSnapshot. Persisted state has versioned extension sections for thermal, transformer and solar data.'],
              ['User interface', 'Blazor Web App with interactive server rendering, shared SCADA components, SVG and CSS driven by theme tokens.'],
              ['Visualisation', 'SVG diagrams for process screens, Three.js for the 3D twins, JavaScript modules for pan, zoom and instruments.'],
              ['Interfaces', 'OPC UA server as a hosted service. Market and solar services consume a read-only step event.'],
              ['Extensibility', 'Generation sources implement a common interface. Twin hotspots and equipment live in catalogue files.'],
              ['Tests', 'More than 800 xUnit and bUnit tests, including OPC UA integration tests against a real in-process server.'],
            ]}
          />
        </div>
        <p className="small muted" style={{ marginTop: 20, maxWidth: '72ch' }}>The application runs as one process on one machine. It has no cloud deployment and no distributed services.</p>
      </Section>

      <Section id="decisions" num="08" title="Engineering decisions">
        <div className="decisions">
          <div className="decision">
            <h3>Simulation separate from the interface</h3>
            <div className="d-body">
              <p><b>Problem.</b> A browser interface refreshes at its own pace and several clients may watch at once.</p>
              <p><b>Decision.</b> The engine steps on its own and publishes immutable snapshots. The operator screens, twins and OPC UA server only read them.</p>
              <p><b>Trade-off.</b> A snapshot is produced each step. In return the engine is deterministic, testable without a browser, and identical for every client.</p>
            </div>
          </div>
          <div className="decision">
            <h3>Dependencies as a supply limit</h3>
            <div className="d-body">
              <p><b>Problem.</b> Intakes, penstock, reservoir and units constrain one another.</p>
              <p><b>Decision.</b> Each step computes a supply limit from penstock capacity, intake capacity and stored volume, scales unit demand to fit and enforces the limit again after the units step.</p>
              <p><b>Trade-off.</b> There is no full hydraulic network solution, so pressure transients such as water hammer are outside the model.</p>
            </div>
          </div>
          <div className="decision">
            <h3>One command path for every client</h3>
            <div className="d-body">
              <p><b>Problem.</b> External control must not bypass the safeguards of the operator interface.</p>
              <p><b>Decision.</b> OPC UA writes are validated, queued and run through the same session call as the buttons. One session controls the plant at a time.</p>
              <p><b>Trade-off.</b> Remote control inherits every interlock, including the inconvenient ones, and the OPC UA command set is deliberately small.</p>
            </div>
          </div>
          <div className="decision">
            <h3>Pushed, gated visual updates</h3>
            <div className="d-body">
              <p><b>Problem.</b> The 3D scene must neither show old data as live nor fall behind.</p>
              <p><b>Decision.</b> One frame every 250 ms, never overlapping. Late frames from an old mode are refused, and the scene freezes when paused or stale.</p>
              <p><b>Trade-off.</b> Values jump after a load or reset instead of interpolating, which keeps the display truthful.</p>
            </div>
          </div>
          <div className="decision">
            <h3>Adding equipment types</h3>
            <div className="d-body">
              <p><b>Problem.</b> The plant should grow without rewriting the engine.</p>
              <p><b>Decision.</b> New plant sources register as generation sources and listen to the step event. Their state saves in its own versioned extension section. The solar plant followed this route.</p>
              <p><b>Trade-off.</b> Positions on the 2D twin are placed by hand in catalogue files and must be re-aligned when an image changes.</p>
            </div>
          </div>
          <div className="decision">
            <h3>Scenarios as catalogue entries</h3>
            <div className="d-body">
              <p><b>Problem.</b> Training situations need to be repeatable and checkable.</p>
              <p><b>Decision.</b> Faults are catalogue entries with physical effects, alarms and repair rules, and key scenarios are calibrated in tests. They are not scripted storylines.</p>
              <p><b>Trade-off.</b> The behaviour emerges from the models, so a model change can shift a scenario. The tests exist to catch that.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="gallery" num="09" title="Screenshot gallery" intro="Captured from the running application at 1920 by 1080. Select an image for fullscreen view with zoom and keyboard navigation.">
        <Gallery shots={shots} categories={categories} />
      </Section>

      <Section id="roadmap" num="10" title="Development roadmap" intro="Based on the project's own documentation. No dates and no completion percentages.">
        <div className="roadmap">
          <div className="done">
            <h3>Implemented</h3>
            <ul>
              <Item icon={CheckCircle2}>Three-unit plant with intake, manifold and penstock hydraulics</Item>
              <Item icon={CheckCircle2}>Governor, excitation and synchronisation</Item>
              <Item icon={CheckCircle2}>Thermal, cooling and transformer models</Item>
              <Item icon={CheckCircle2}>Alarms, maintenance, failure catalogue and reliability profiles</Item>
              <Item icon={CheckCircle2}>Plant state saving and restore</Item>
              <Item icon={CheckCircle2}>Market and economics model</Item>
              <Item icon={CheckCircle2}>Solar power plant</Item>
              <Item icon={CheckCircle2}>2D and 3D digital twins</Item>
              <Item icon={CheckCircle2}>OPC UA telemetry and commands</Item>
            </ul>
          </div>
          <div className="prog">
            <h3>In development</h3>
            <ul>
              <Item icon={Clock}>Validation of the 3D twin&apos;s live mode: implemented, end-to-end checks partly done</Item>
              <Item icon={Clock}>3D solar twin refinements</Item>
            </ul>
          </div>
          <div className="plan">
            <h3>Planned</h3>
            <p className="xs muted">Gaps named in the documentation. None is scheduled.</p>
            <ul>
              <Item icon={Circle}>Spillway discharge and generator and bus current in the 3D twin</Item>
              <Item icon={Circle}>Pressure transients such as water hammer</Item>
              <Item icon={Circle}>OPC UA alarms and conditions, and history</Item>
              <Item icon={Circle}>A verified Ignition project against the OPC UA server</Item>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
