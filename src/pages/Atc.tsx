import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Circle } from 'lucide-react';
import type { ReactNode } from 'react';
import { Seo } from '../components/Seo';
import { Section, Table, Tags, TitleBlock } from '../components/Section';
import { Figure } from '../components/Figure';
import { Gallery } from '../components/Gallery';
import { DepartureFlow } from '../components/diagrams/DepartureFlow';
import { AtcArchitecture } from '../components/diagrams/AtcArchitecture';
import { atcCategories, atcShots } from '../data/atc';
import { findProject } from '../data/projects';

const project = findProject('air-traffic-control-simulator')!;

const toc = [
  ['overview', 'Overview'],
  ['airport', 'Airport model'],
  ['departures', 'Departures'],
  ['arrivals', 'Arrivals and radar'],
  ['safety', 'Safety and workload'],
  ['radio', 'Radio and training'],
  ['traffic', 'Traffic and scenarios'],
  ['software', 'Software'],
  ['decisions', 'Decisions'],
  ['gallery', 'Gallery'],
  ['roadmap', 'Roadmap'],
];

const Item = ({ icon: Icon, children }: { icon: typeof Circle; children: ReactNode }) => (
  <li><Icon aria-hidden="true" />{children}</li>
);

export default function Atc() {
  return (
    <>
      <Seo title={project.title} description={project.metaDescription} />

      <div className="container page-top">
        <p className="small"><Link className="link-quiet" style={{ minHeight: 32 }} to="/projects">All projects</Link></p>
        <h1 className="page-title" style={{ marginTop: 12, maxWidth: '16ch' }}>{project.title}</h1>
        <p className="lead" style={{ marginTop: 20 }}>
          An independent simulation of airport operations at Oslo Gardermoen. The controller works ground, tower and approach: pushback, taxi routing, line-up, takeoff and landing clearances, handovers, radio calls and radar.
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
          <Figure id="atc-ground-overview" full priority caption="Ground control at Oslo Gardermoen (ENGM) with six departures waiting for pushback clearance. Captured from the running simulator. Map data: OpenStreetMap contributors (ODbL)." />
        </div>
      </div>

      <Section id="overview" num="01" title="Overview">
        <div className="split">
          <div className="a"><p className="lead">The simulator explores how software can represent airport operations and the workload of the person coordinating them.</p></div>
          <div className="b prose">
            <p>Pilots request clearances by radio. The controller answers with buttons or, optionally, spoken commands. Aircraft then move on the real layout of the airport: they are pushed back, taxi along a planned route, hold short of runways, line up, take off, land and vacate. Every command is checked against rules, and unsafe or slow handling costs score and raises stress.</p>
            <p>It is an entertainment and educational simulator. The radio phraseology is simplified and not certified ATC phraseology, and the procedure data is for simulation only and must not be used for navigation.</p>
          </div>
        </div>
      </Section>

      <Section id="airport" num="02" title="Airport model" intro="The airport is data, not code. The engine contains no airport-specific logic.">
        <div className="fig-grid">
          <Figure className="s6" id="atc-gates-zoom" />
          <Figure className="s6" id="atc-gates-zoom-dark" />
        </div>
        <div style={{ marginTop: 40 }}>
          <Table
            head={['Topic', 'How it is handled']}
            rows={[
              ['Source data', 'An OpenStreetMap export of ENGM is converted by an import tool into runways, taxiways, aprons, buildings, stands and holding positions, with source hashes and attribution kept in the output.'],
              ['Layout', 'Two parallel runways, 01L/19R and 01R/19L, a connected taxiway network and stands along the piers.'],
              ['Routing graph', 'Taxi edges share vertices exactly. Crossings of a runway are inferred from geometry and carry a cost. Taxiway names come only from the data and are never invented.'],
              ['Gaps in the data', 'Stand connections to the taxi network, pushback direction, one-way rules and wingspan limits are not in the source. Missing stand connectors are derived and flagged. Unknown limits are treated as unknown, not as zero.'],
              ['Layout editor', 'Corrections (connect a stand, close an edge, add an edge, set a stand heading) are stored apart from the imported files, so the imported data is never modified.'],
              ['Portability', 'Airport data and configuration are the only airport-specific inputs. Tests use two synthetic airports as well as ENGM.'],
            ]}
          />
        </div>
      </Section>

      <Section id="departures" num="03" title="Departures" intro="A departure is a conversation between pilot and controller. Each step waits for the controller, and the time it waits counts.">
        <DepartureFlow />
        <div className="fig-grid" style={{ marginTop: 40 }}>
          <Figure className="s6" id="atc-pushback-request" />
          <Figure className="s6" id="atc-taxi-route" />
          <Figure className="s4" id="atc-hold-short" />
          <Figure className="s4" id="atc-line-up" />
          <Figure className="s4" id="atc-takeoff" />
        </div>
        <div className="split" style={{ marginTop: 48 }}>
          <div className="a prose">
            <h3 className="sub-head">Routing</h3>
            <p>A route planner searches the taxi graph (A* or Dijkstra, which give the same cost) from the stand to a holding point of the chosen runway. It avoids closed edges and edges whose known wingspan limit is below the aircraft's, and offers alternatives with Next route. The controller can also steer the route by clicking junctions on the map.</p>
          </div>
          <div className="b prose">
            <h3 className="sub-head">State and safety</h3>
            <p>Aircraft move through a state machine with validated transitions, so a command that does not fit the current state is refused. Aircraft stop for each other on the ground, and the pilot&apos;s request wording is generated from the same templates that produce the readbacks.</p>
          </div>
        </div>
      </Section>

      <Section id="arrivals" num="04" title="Arrivals and radar" intro="Arrivals can be spawned on a runway at a chosen distance, automatically with a seed, or by approach and departure radar.">
        <div className="fig-grid">
          <Figure className="s6" id="atc-arrival-control" />
          <Figure className="s6" id="atc-arrivals-awaiting" />
          <Figure className="s6" id="atc-ground-handover" />
          <Figure className="s6" id="atc-radar" />
        </div>
        <div className="split" style={{ marginTop: 48 }}>
          <div className="a prose">
            <h3 className="sub-head">Landing</h3>
            <p>The controller clears an arrival to land, continues the approach or orders a go-around. After touchdown the aircraft vacates by an exit, is handed to Ground and taxis to a stand. A go-around follows a missed-approach procedure selected by airport, runway and approach type, and falls back to a generic climb that is labelled as such.</p>
          </div>
          <div className="b prose">
            <h3 className="sub-head">Radar</h3>
            <p>A separate radar window shows range rings, the runways, arrivals and departures and the waypoints. The waypoints are generated for the simulator, with the arrival entry points 20 to 25 NM out, and are not published procedures. Handovers between Approach, Tower and Departure change the frequency.</p>
          </div>
        </div>
      </Section>

      <Section id="safety" num="05" title="Safety and workload" intro="The simulator measures what the controller cannot see directly: how long pilots wait and how close aircraft come.">
        <div className="split">
          <div className="a"><Figure id="atc-near-miss" /></div>
          <div className="b">
            <Table
              head={['Situation', 'Default effect']}
              rows={[
                ['Safety stop worked, gap of 3 m or more', 'No penalty'],
                ['Head-on stop lasting 20 s', 'Potential conflict, resolution offered, no penalty'],
                ['Footprint gap under 3 m', 'Near miss: both aircraft stop, score −100, stress +15, +20 per aircraft'],
                ['Footprints touch', 'Ground collision: score −250, stress +30, +35 per aircraft'],
              ]}
            />
            <p className="small muted" style={{ marginTop: 16, maxWidth: '62ch' }}>Footprints are a fuselage and a wing rectangle computed from the aircraft type. In the air, a near miss between arrivals raises an alert like the one shown. Stress keeps rising while a pilot waits, and pilots repeat unanswered requests. A status bar counts handled departures and arrivals, errors, crashes, ground incidents and penalty for the shift.</p>
          </div>
        </div>
      </Section>

      <Section id="radio" num="06" title="Radio, voice and training" intro="Radio calls are generated deterministically. Voices and speech recognition are optional extras.">
        <div className="fig-grid">
          <Figure className="s6" id="atc-radio" />
          <Figure className="s6" id="atc-trainer" />
        </div>
        <div style={{ marginTop: 40 }}>
          <Table
            head={['Part', 'What it does']}
            rows={[
              ['Phraseology', 'Deterministic templates with seeded variation, no language model. Callsigns, runways, taxiways and frequencies are pronounced by a dedicated service.'],
              ['Pilot voices', 'A local speech server turns text into audio with Windows voices, and radio effects are applied to the audio. Without the server, the browser\'s own speech is used.'],
              ['Voice recognition', 'Off by default. A local offline model transcribes push-to-talk audio, a normaliser turns spoken forms into callsigns and runways, and a template interpreter builds a typed command.'],
              ['One command path', 'Spoken commands and buttons share one validated service. A spoken command can be shown for confirmation before it executes.'],
              ['Advanced communications', 'Off by default. Adds radio contention, partial reception and readback errors that the controller must correct, with difficulty presets.'],
              ['Trainer', 'A pop-out guide shows what to say next for each aircraft, with the phonetic form and the readback to expect.'],
            ]}
          />
        </div>
      </Section>

      <Section id="traffic" num="07" title="Traffic and scenarios">
        <div className="split">
          <div className="a"><Figure id="atc-operations" /></div>
          <div className="b prose">
            <p>The Operations tab holds runway configuration, traffic loading and scenario files. Load Traffic takes one snapshot of aircraft around the airport from a public data source through a local proxy, classifies each aircraft conservatively (ground, approaching, departing, overflight) and places the usable ones into the simulation, which stays paused. Aircraft that cannot be classified with confidence are excluded with a reason.</p>
            <p>Save Scenario writes the whole simulation to a versioned file, and Load Scenario restores it paused after a preview and a confirmation. Radio history is shown but never replayed.</p>
            <p className="small muted">The data is a single snapshot, not a live feed. Imported airborne aircraft fly a simple intercept to the final approach join point.</p>
          </div>
        </div>
      </Section>

      <Section id="software" num="08" title="Software architecture" intro="The simulation runs in the browser. Libraries without any UI dependency hold the rules.">
        <AtcArchitecture />
        <div style={{ marginTop: 40 }}>
          <Table
            head={['Concern', 'How it is handled']}
            rows={[
              ['Domain', 'AirportOperations.Core holds the taxi graph, runways, stands, flight state, events and units. Atc.Core holds the airport layout schema and projection.'],
              ['Simulation engine', 'A fixed-step clock with speed multipliers and pause, an aircraft state machine with central validated transitions, movement, route planning, runway control and handovers.'],
              ['Communications', 'A UI-free library for phraseology, pronunciation, radio queues and voice commands. Movement and timers never wait for audio.'],
              ['User interface', 'Blazor WebAssembly with an SVG map (pan and zoom), strips, dialogs and a radar page, plus JavaScript modules for map, audio and microphone.'],
              ['Hosting', 'Atc.Host is an ASP.NET Core host on the loopback address that serves the app and can start and stop the two optional services. Control actions need a local origin and a custom header.'],
              ['Extensibility', 'New airports are added as data. Missed-approach procedures and frequencies are looked up by airport and runway.'],
              ['Tests', 'More than 850 NUnit tests across the libraries, including two synthetic airports and an ENGM smoke test, plus tests for the browser modules.'],
            ]}
          />
        </div>
        <p className="small muted" style={{ marginTop: 20, maxWidth: '72ch' }}>There is no cloud deployment and no database. The app and its optional helpers run on the controller&apos;s own computer.</p>
      </Section>

      <Section id="decisions" num="09" title="Engineering decisions">
        <div className="decisions">
          <div className="decision">
            <h3>Airports as data</h3>
            <div className="d-body">
              <p><b>Problem.</b> Hard-coding one airport makes every rule an exception.</p>
              <p><b>Decision.</b> Runways, taxi graph, stands, frequencies and procedures are loaded data, and the engine has no ENGM-specific code. Synthetic test airports guard that.</p>
              <p><b>Trade-off.</b> Real data is incomplete, so the importer must derive missing links and say so in the output.</p>
            </div>
          </div>
          <div className="decision">
            <h3>One path for every command</h3>
            <div className="d-body">
              <p><b>Problem.</b> Voice input must not become a way around the rules.</p>
              <p><b>Decision.</b> Buttons and voice both call one validated command service. Ambiguous speech is rejected instead of guessed.</p>
              <p><b>Trade-off.</b> Combined instructions in one sentence are refused and must be said one at a time.</p>
            </div>
          </div>
          <div className="decision">
            <h3>Templates instead of a language model</h3>
            <div className="d-body">
              <p><b>Problem.</b> Radio text must be predictable enough to test and to teach.</p>
              <p><b>Decision.</b> Phrases come from templates with seeded variation, shared by the pilot calls, the readbacks and the trainer.</p>
              <p><b>Trade-off.</b> Less variety than free text, and no handling of phraseology the templates do not know.</p>
            </div>
          </div>
          <div className="decision">
            <h3>Routing without invented facts</h3>
            <div className="d-body">
              <p><b>Problem.</b> Open data lacks one-way rules, limits and some names.</p>
              <p><b>Decision.</b> The router uses only what is in the data. Unknown stays unknown, derived links are flagged, and the editor stores corrections separately.</p>
              <p><b>Trade-off.</b> Routes can be legal on paper and unrealistic in practice until the layout has been reviewed.</p>
            </div>
          </div>
          <div className="decision">
            <h3>A browser-hosted simulation with optional helpers</h3>
            <div className="d-body">
              <p><b>Problem.</b> Speech engines and traffic APIs cannot run, or be called, from a browser.</p>
              <p><b>Decision.</b> The core runs in WebAssembly. Speech and traffic access sit in small local services that are off or optional, and the app falls back to browser speech when the server is absent.</p>
              <p><b>Trade-off.</b> Full features need a Windows machine and a few local processes.</p>
            </div>
          </div>
          <div className="decision">
            <h3>Saved scenarios with a format version</h3>
            <div className="d-body">
              <p><b>Problem.</b> Saved situations must survive model changes.</p>
              <p><b>Decision.</b> Scenario files carry a format version, and older versions still load.</p>
              <p><b>Trade-off.</b> Some state, such as pending timers and random generators, is not saved and is approximated on restore.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="gallery" num="10" title="Screenshot gallery" intro="Captured from the running simulator at 1920 by 1080. Select an image for fullscreen view with zoom and keyboard navigation.">
        <Gallery shots={atcShots} categories={atcCategories} />
        <p className="xs muted" style={{ marginTop: 20 }}>Map data: © OpenStreetMap contributors, ODbL.</p>
      </Section>

      <Section id="roadmap" num="11" title="Development roadmap" intro="Based on the project&apos;s own documentation. No dates and no completion percentages.">
        <div className="roadmap">
          <div className="done">
            <h3>Implemented</h3>
            <ul>
              <Item icon={CheckCircle2}>Ground control from pushback to takeoff</Item>
              <Item icon={CheckCircle2}>Arrivals, landing clearance, go-around and vacating</Item>
              <Item icon={CheckCircle2}>Taxi route planning on the OpenStreetMap graph</Item>
              <Item icon={CheckCircle2}>Ground incident detection and stress scoring</Item>
              <Item icon={CheckCircle2}>Radio, pilot voices and an ATC trainer</Item>
              <Item icon={CheckCircle2}>Optional offline voice recognition</Item>
              <Item icon={CheckCircle2}>Approach and departure radar with handovers</Item>
              <Item icon={CheckCircle2}>Advanced radio communications, off by default</Item>
              <Item icon={CheckCircle2}>Traffic import and scenario files</Item>
              <Item icon={CheckCircle2}>Layout editor with separate corrections</Item>
            </ul>
          </div>
          <div className="prog">
            <h3>In development</h3>
            <ul>
              <Item icon={Clock}>Review of radar policy values such as glide path capture criteria</Item>
            </ul>
          </div>
          <div className="plan">
            <h3>Planned</h3>
            <p className="xs muted">Limitations named in the documentation. None is scheduled.</p>
            <ul>
              <Item icon={Circle}>Several controller positions with enforced aircraft ownership</Item>
              <Item icon={Circle}>Approach and tower handling for imported airborne traffic beyond the join point</Item>
              <Item icon={Circle}>Taxi clearances and one-way data as routing constraints</Item>
              <Item icon={Circle}>Combined spoken instructions</Item>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
