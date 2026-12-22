import { ExternalLink, Mail, FileText, Code2, Cog, Zap, Plane, Timer, Layers } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Section } from '../components/Section';
import { profile, hasContact } from '../data/profile';

const areas = [
  { icon: Code2, t: 'Modern software development', d: 'Backend development, cloud technologies and system integration.' },
  { icon: Cog, t: 'Industrial automation', d: 'Professional experience in industrial automation, applied here to SCADA-style simulation.' },
  { icon: Zap, t: 'Energy systems', d: 'Explored independently in the hydropower simulator: generation, grid connection, transformers and market accounting.' },
  { icon: Plane, t: 'Aviation', d: 'Professional experience with aviation software, and an independent air traffic control simulator.' },
  { icon: Timer, t: 'Simulation', d: 'Deterministic engines, equipment models and failure scenarios.' },
  { icon: Layers, t: 'Digitalisation', d: 'Turning physical systems into software that can be operated, monitored and tested.' },
];

export default function About() {
  return (
    <>
      <Seo title="About" description="Zeno Mateescu is a senior software engineer in Oslo working across software development, industrial automation, energy systems, aviation and simulation." />
      <div className="container page-top">
        <h1 className="page-title">About</h1>
        <p className="lead" style={{ marginTop: 20 }}>
          {profile.name} is a {profile.role.toLowerCase()} based in {profile.location}. Professional experience covers industrial automation, backend development, cloud technologies, system integration and aviation software.
        </p>
      </div>
      <Section id="intersection" num="01" title="Where the work sits" intro="Software engineering applied to real engineering domains.">
        <ul className="rule-list two-col">
          {areas.map(({ icon: Icon, t, d }) => (
            <li key={t}><Icon aria-hidden="true" /><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ul>
      </Section>
      <Section id="zensimulations" num="02" title="About ZenSimulations">
        <div className="split">
          <div className="a"><p className="lead">A personal initiative, not a company.</p></div>
          <div className="b prose">
            <p>ZenSimulations is an independent personal engineering initiative. It collects simulators built to understand complex systems by modelling them: how a hydropower plant starts, synchronises and reacts to faults, or how traffic is coordinated around an airport.</p>
            <p>The projects are not commercial products, client deliveries or certified training systems. They are engineering work in the open, with their limits stated.</p>
          </div>
        </div>
      </Section>
      {hasContact && (
        <Section id="contact" num="03" title="Contact">
          <div className="contact-list">
            {profile.linkedin && <a href={profile.linkedin} rel="noopener noreferrer"><ExternalLink aria-hidden="true" />LinkedIn</a>}
            {profile.github && <a href={profile.github} rel="noopener noreferrer"><ExternalLink aria-hidden="true" />GitHub</a>}
            {profile.email && <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" />Email</a>}
            {profile.cv && <a href={profile.cv}><FileText aria-hidden="true" />Download CV</a>}
          </div>
        </Section>
      )}
    </>
  );
}
