import type { ReactElement } from 'react';
import { useParams } from 'react-router-dom';
import { findProject } from '../data/projects';
import Hydropower from './Hydropower';
import Atc from './Atc';
import ProjectPlaceholder from './ProjectPlaceholder';
import NotFound from './NotFound';

// Register new full case studies here: slug -> component.
const caseStudies: Record<string, () => ReactElement> = {
  'hydroelectric-power-plant-simulator': Hydropower,
  'air-traffic-control-simulator': Atc,
};

export default function ProjectPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;
  const Study = project.detail === 'case-study' ? caseStudies[project.slug] : undefined;
  return Study ? <Study /> : <ProjectPlaceholder project={project} />;
}
