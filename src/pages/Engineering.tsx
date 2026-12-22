import { Seo } from '../components/Seo';
import { Section } from '../components/Section';

const principles = [
  { t: 'Modelling complex systems', p: [
    'Each part of the plant is modelled at the level its question needs. The reservoir is a mass balance, the thermal behaviour is a set of lumped heat balances, the exciter is first order, and the grid is a strong source.',
    'What is not modelled is written down (water hammer, detailed protection relays) and the interface shows N/A instead of an invented value.' ] },
  { t: 'Domain-driven thinking', p: [
    'The code uses the plant\'s own vocabulary: intakes, units, breaker 52G1, permissives, trips, lead and standby pumps. Equipment keeps its plant tag from the engine to the alarm text, the maintenance register and the OPC UA node name.' ] },
  { t: 'Software maintainability', p: [
    'Five projects reference each other in one direction only. Models are described in short notes next to the code (model approximations, thermal, transformer, solar, market, OPC UA) that state equations, limits and constants. More than 800 automated tests (xUnit and bUnit) cover the engine, the application layer, the components and the OPC UA server.' ] },
  { t: 'Separation of responsibilities', p: [
    'The simulation engine has no user interface dependency and no wall clock: time is the number of steps multiplied by the step length. The interface reads immutable snapshots and sends commands through one service. Digital twin state is limited to selection, zoom and theme.' ] },
  { t: 'Real-time communication', p: [
    'The simulation steps every 100 ms. The browser interface runs over a Blazor Server circuit, the 3D twin receives one frame every 250 ms without overlapping calls, and the OPC UA server publishes changed values on its own 250 ms timer. A twin that stops receiving data marks itself stale instead of showing old values as live.' ] },
  { t: 'Industrial interoperability', p: [
    'The OPC UA server follows the conventions clients expect: string NodeIds, engineering-unit properties, standard status codes and user-name authentication. Anonymous sessions are read only, and only the command nodes can be written.' ] },
  { t: 'Human-machine interface design', p: [
    'Screens share one set of SCADA components and design tokens. State is carried by text and symbol as well as colour. An acknowledged alarm stays active until its condition clears, and only one session at a time holds control while others observe.' ] },
  { t: 'Reliability and failure scenarios', p: [
    'A failure catalogue lists, for each fault, the physical consequences, the alarms it raises, the protection actions and the recommended operator response. Scenarios such as the loss of a transformer fan bank are calibrated and checked by tests, so a change to the model that alters their timing is noticed.' ] },
  { t: 'Extensibility', p: [
    'Equipment positions for the twins live in catalogue files, persisted state is stored in versioned extension sections, and market and solar services subscribe to a read-only step event rather than editing the engine. The solar plant was added as a generation source in that way.' ] },
  { t: 'Engineering trade-offs', p: [
    'Blazor Server keeps logic and state in one process, which suits a single-operator simulator and gives the browser no business logic, but it needs a persistent connection. A fixed 100 ms step is deterministic and testable, and rules out sub-step phenomena. Training constants were chosen over manufacturer data, and labelled as such.' ] },
];

export default function Engineering() {
  return (
    <>
      <Seo title="Engineering approach" description="How ZenSimulations models complex systems: separation of simulation and interface, deterministic engines, industrial interoperability, failure scenarios and honest limits." />
      <div className="container page-top">
        <h1 className="page-title">Engineering approach</h1>
        <p className="lead" style={{ marginTop: 20 }}>
          Principles drawn from the hydropower simulator, with the trade-offs they involved. Each statement describes something in the code, not an aspiration.
        </p>
      </div>

      <Section id="principles" num="01" title="Principles in practice">
        <div className="decisions">
          {principles.map((x) => (
            <div className="decision" key={x.t}>
              <h3>{x.t}</h3>
              <div className="d-body">{x.p.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="validity" num="02" title="What the models are, and are not">
        <div className="split">
          <div className="a"><p className="lead">Engineering-inspired, not validated.</p></div>
          <div className="b prose">
            <p>The simulators use simplified models with demonstration constants. Reservoir levels, intake elevations, loss coefficients, transformer ratings and prices are training values, not data from a real station and not manufacturer data.</p>
            <p>None of the models has been validated against measurements from a plant. They are meant to behave plausibly enough to practise operation and to test software, and should not be used to design or assess real equipment.</p>
          </div>
        </div>
      </Section>

      <Section id="ai" num="03" title="AI-assisted development">
        <div className="split">
          <div className="a"><p className="lead">A tool under direction, not the author of the design.</p></div>
          <div className="b prose">
            <p>Much of the simulator&apos;s code is written with an AI coding assistant. The repository contains written rules for it: read the design guide before UI work, reuse shared components, leave the simulation engine alone during interface changes, and inspect the running interface before calling work finished.</p>
            <p><strong>What the author provides:</strong> the domain knowledge and the choice of what to build, the architecture and layer boundaries, the review of every change, and the decision to accept it. Tests and screenshots of the running application are the evidence that a change works.</p>
            <p><strong>What the assistant provides:</strong> implementation speed, drafts of tests and documentation, and a second reader for design questions. Its output is treated as a proposal.</p>
            <p>This website was also built with AI assistance, from a written specification and with its facts checked against the running simulator and its documentation.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
