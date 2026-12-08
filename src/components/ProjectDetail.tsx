import type { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const hasImpacts = project.features?.some((feature) => feature.impact);

  return (
    <section className="section project-detail">
      <div className="container">
        <a className="project-detail__back" href="#projects">← All projects</a>
        <header className="project-detail__header">
          <div>
            <p className="project-detail__eyebrow">PROJECT DETAILS</p>
            <h1>{project.title}</h1>
            <p className="project-detail__subtitle">{project.subtitle}</p>
            {project.status && <span className="badge">{project.status}</span>}
          </div>
          {project.links.length > 0 && (
            <ul className="project-detail__links">
              {project.links.map((link) => (
                <li key={link.label}>
                  <a className={link.label === 'Live app' ? 'btn btn--primary' : 'btn'} href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </header>

        <p className="project-detail__intro">{project.description}</p>
        {project.image && (
          <figure className="project-detail__visual">
            <img src={project.image} alt={project.imageAlt} />
          </figure>
        )}
        {project.tech && <p className="project-detail__tech"><strong>Built with</strong> {project.tech.join(' · ')}</p>}

        {project.features && (
          <section className="project-detail__section" aria-labelledby="project-features-title">
            <h2 id="project-features-title">{hasImpacts ? 'What we’re building & why it matters' : 'What you can do'}</h2>
            <ol className="project-detail__features">
              {project.features.map((feature, index) => (
                <li key={feature.title}>
                  <span className="project-detail__number">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                    {feature.impact && <p className="project-detail__impact"><strong>Impact</strong> {feature.impact}</p>}
                    {feature.image && (
                      <figure className="project-detail__feature-visual">
                        <img src={feature.image} alt={feature.imageAlt} loading="lazy" />
                      </figure>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
        {project.goal && <p className="project-detail__goal"><strong>Our goal</strong> {project.goal}</p>}
      </div>
    </section>
  );
}
