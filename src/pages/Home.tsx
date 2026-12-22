import { Link } from 'react-router-dom';
import { Cog, Timer, Box, Network, Cable, Zap, Plane, MonitorCog } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Section, Tags, TitleBlock } from '../components/Section';
import { Figure } from '../components/Figure';
import '../data/hydropower';
import { img } from '../data/media';
import { useLightbox } from '../components/Lightbox';
import { projects, projectPath } from '../data/projects';

const disciplines = [
  { icon: Cog, t: 'Industrial automation', d: 'Operator interfaces with interlocks, permissives and command sequences.' },
  { icon: Timer, t: 'Real-time simulation', d: 'A deterministic fixed-step engine kept apart from the user interface.' },
  { icon: Box, t: 'Digital twins', d: '2D and 3D twins driven by the same live plant state.' },
  { icon: Network, t: 'Software architecture', d: 'A layered .NET solution with immutable snapshots between engine and clients.' },
  { icon: Cable, t: 'Industrial connectivity', d: 'An embedded OPC UA server with read-only telemetry and authenticated commands.' },
  { icon: Zap, t: 'Energy systems', d: 'Hydropower, synchronisation, transformers, grid balance and market accounting.' },
  { icon: Plane, t: 'Aviation systems', d: 'Ground, tower and radar work, taxi routing and radio phraseology at an airport.' },
  { icon: MonitorCog, t: 'Human-machine interfaces', d: 'Alarm handling, equipment hierarchy and light and dark operator themes.' },
];

const callouts = [
  { n: 1, x: 22, y: 55, t: 'Reservoir with three intakes at different elevations.' },
  { n: 2, x: 52, y: 34, t: 'Three Francis turbine and generator units with breakers.' },
  { n: 3, x: 80, y: 58, t: 'Main transformer T1 and the 420 kV grid connection.' },
  { n: 4, x: 34, y: 91.5, t: 'Alarm banner. Acknowledging does not clear a fault.' },
];

export default function Home() {
  const { open } = useLightbox();
  const [hydro, atc] = projects;
  return (
    <>
      <Seo />
      <section className="hero" aria-labelledby="hero-h">
        <div className="container">
          <h1 id="hero-h">
            <span>Engineering the Virtual.</span>
            <span>Understanding the Real.</span>
          </h1>
          <p className="lead">
            ZenSimulations is an independent software engineering portfolio exploring industrial systems, energy production, aviation and real-time simulation through interactive digital environments.
          </p>
          <div className="actions">
            <Link className="btn" to="/projects">Explore Projects</Link>
            <Link className="link-quiet" to="/engineering">Engineering Approach</Link>
          </div>
          <div className="sheet-frame">
            <div className="sheet">
              <button
                type="button"
                className="fig-btn"
                style={{ border: 0, cursor: 'zoom-in' }}
                onClick={() => open('plant-overview')}
                aria-label="Open the plant overview screenshot fullscreen"
              >
                <img
                  src={img('plant-overview')}
                  alt="Plant overview screen of the hydroelectric power plant simulator: reservoir with three intakes, penstock, three turbine-generator units, bus, transformer and grid."
                  width={1920}
                  height={1080}
                  fetchPriority="high"
                />
              </button>
              {callouts.map((c) => (
                <span key={c.n} className="marker" style={{ left: `${c.x}%`, top: `${c.y}%` }} aria-hidden="true">{c.n}</span>
              ))}
            </div>
            <ol className="legend" aria-label="Screenshot key">
              {callouts.map((c) => (
                <li key={c.n}><b aria-hidden="true">{c.n}</b><span>{c.t}</span></li>
              ))}
            </ol>
            <p className="xs muted" style={{ marginTop: 14 }}>Screenshot of the Hydroelectric Power Plant Simulator, captured from the running application.</p>
          </div>
        </div>
      </section>

      <Section id="projects" num="01" title="Projects" intro="Two independent simulators, each documented as an engineering case study.">
        <article className="showcase">
          <div className="media">
            <Figure id="twin-3d-overview" caption={false} />
          </div>
          <div className="body">
            <h3>{hydro.title}</h3>
            <p className="muted">{hydro.summary}</p>
            <TitleBlock items={[
              { k: 'Status', v: <span className="status-ok">In active development</span> },
              { k: 'Category', v: hydro.category },
            ]} />
            <Tags items={hydro.stack} />
            <div className="actions">
              <Link className="btn" to={projectPath(hydro)}>View case study</Link>
            </div>
          </div>
        </article>
        <article className="showcase flip">
          <div className="media">
            <Figure id="atc-ground-overview" caption={false} />
          </div>
          <div className="body">
            <h3>{atc.title}</h3>
            <p className="muted">{atc.summary}</p>
            <TitleBlock items={[
              { k: 'Status', v: <span className="status-ok">In active development</span> },
              { k: 'Category', v: atc.category },
            ]} />
            <Tags items={atc.stack.slice(0, 7)} />
            <div className="actions">
              <Link className="btn" to={projectPath(atc)}>View case study</Link>
            </div>
          </div>
        </article>
      </Section>

      <Section id="disciplines" num="02" title="Engineering disciplines" intro="The areas these projects work in, each tied to something that exists in the code.">
        <ul className="rule-list two-col">
          {disciplines.map(({ icon: Icon, t, d }) => (
            <li key={t}>
              <Icon aria-hidden="true" />
              <div><h3>{t}</h3><p>{d}</p></div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="engineer" num="03" title="About the engineer">
        <div className="split">
          <div className="a">
            <p className="lead">Zeno Mateescu is a senior software engineer in Oslo.</p>
          </div>
          <div className="b prose">
            <p>
              Professional experience covers industrial automation, backend development, cloud technologies, system integration and aviation software. ZenSimulations is where that experience meets independent work on real engineering systems: plants, grids and airports modelled in software that people can operate.
            </p>
            <div className="actions"><Link className="link-quiet" to="/about">About Zeno</Link></div>
          </div>
        </div>
      </Section>
    </>
  );
}
