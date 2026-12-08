import type { Project } from '../types';
import Section from './Section';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects" title="Selected projects">
      <div className="project-grid">
        {projects.map((project) => (
          <a className="project-card" href={`#/projects/${project.slug}`} key={project.slug}>
            <figure className="project-card__visual">
              <img src={project.previewImage || project.image} alt={project.previewAlt || project.imageAlt} loading="lazy" />
              {project.status && <span className="project-card__status">{project.status}</span>}
            </figure>
            <div className="project-card__body">
              <p className="project-card__eyebrow">{project.subtitle}</p>
              <h3>{project.title}</h3>
              <p className="project-card__summary">{project.summary || project.description}</p>
              <span className="project-card__link">Explore project <span aria-hidden="true">↗</span></span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
