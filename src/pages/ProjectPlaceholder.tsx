import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { Seo } from '../components/Seo';
import { Section, TitleBlock } from '../components/Section';
import type { Project } from '../data/projects';

export default function ProjectPlaceholder({ project }: { project: Project }) {
  return (
    <>
      <Seo title={project.title} description={project.metaDescription} />
      <div className="container page-top">
        <p className="small"><Link className="link-quiet" style={{ minHeight: 32 }} to="/projects">All projects</Link></p>
        <h1 className="page-title" style={{ marginTop: 12 }}>{project.title}</h1>
        <p className="lead" style={{ marginTop: 20 }}>{project.summary}</p>
        <div style={{ marginTop: 32 }}>
          <TitleBlock items={[
            { k: 'Status', v: <span className="under-prep"><Activity aria-hidden="true" />Technical showcase under preparation</span> },
            { k: 'Category', v: project.category },
            { k: 'Type', v: 'Independent engineering project' },
            { k: 'Technology stack', v: project.stackNote ?? 'To be listed' },
          ]} />
        </div>
      </div>
      <Section id="status" num="01" title="What is published so far">
        <div className="split">
          <div className="a"><p className="lead">Nothing beyond the description above.</p></div>
          <div className="b prose">
            <p>No screenshots, architecture diagrams or feature lists are published for this project yet. They will be added only once they have been verified against the running application, in the same way as the hydroelectric case study.</p>
            <p>In the meantime, the <Link to="/projects/hydroelectric-power-plant-simulator" style={{ fontWeight: 500 }}>hydroelectric power plant simulator</Link> shows how each project is documented.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
