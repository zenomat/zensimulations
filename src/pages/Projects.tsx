import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { Tags } from '../components/Section';
import { projects, projectPath } from '../data/projects';
import '../data/hydropower';
import '../data/atc';
import { thumb } from '../data/media';
import { Activity } from 'lucide-react';

export default function Projects() {
  return (
    <>
      <Seo title="Projects" description="Independent simulation projects by ZenSimulations: a hydroelectric power plant simulator and an air traffic control simulator." />
      <div className="container page-top">
        <h1 className="page-title">Projects</h1>
        <p className="lead" style={{ marginTop: 20 }}>Independent simulators, each documented from what actually runs.</p>
        <div style={{ marginTop: 'clamp(28px, 4vw, 48px)' }}>
          {projects.map((p) => (
            <article className="project-row" key={p.slug}>
              <div className="media">
                {p.cover && p.folder ? (
                  <Link to={projectPath(p)} aria-label={`${p.title}: open project`}>
                    <img src={thumb(p.cover)} alt={p.coverAlt ?? ''} width={640} height={360} loading="lazy" style={{ border: '1px solid var(--color-rule)', borderRadius: 'var(--radius-card)', width: '100%', height: 'auto' }} />
                  </Link>
                ) : (
                  <div className="preview-panel"><div className="caption-inner"><strong>No screenshots yet</strong><span className="small muted">Showcase under preparation.</span></div></div>
                )}
              </div>
              <div className="body">
                <h2><Link to={projectPath(p)} style={{ textDecoration: 'none' }}>{p.title}</Link></h2>
                <p className="muted">{p.summary}</p>
                <p className="small">
                  {p.status === 'active' ? <span className="status-ok">{p.statusLabel}</span> : <span className="under-prep"><Activity aria-hidden="true" />{p.statusLabel}</span>}
                </p>
                {p.stack.length > 0 && <Tags items={p.stack} />}
                <div className="actions"><Link className="link-quiet" to={projectPath(p)}>{p.detail === 'case-study' ? 'Read the case study' : 'Project page'}</Link></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
