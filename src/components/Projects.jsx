import Section from './Section.jsx';
import TagList from './TagList.jsx';

export default function Projects({ projects }) {
  return (
    <Section id="projects" title="Projects">
      <div className="stack">
        {projects.map((p) => (
          <article className={`project${p.image ? ' project--featured' : ''}`} key={p.title}>
            <div className="project__content">
              <header className="project__head">
                <h3>
                  {p.title} <span className="muted">— {p.subtitle}</span>
                  {p.status && <span className="badge">{p.status}</span>}
                </h3>
                {p.links.length > 0 && (
                  <ul className="project__links">
                    {p.links.map((l) => (
                      <li key={l.label}>
                        <a className={l.label === 'Live app' ? 'project__link--primary' : undefined} href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </header>
              <p className="project__desc">{p.description}</p>
              <TagList items={p.focus || p.tech} />
            </div>
            {p.image && (
              <figure className="project__visual">
                <img src={p.image} alt={p.imageAlt} loading="lazy" />
              </figure>
            )}
            {p.features && (
              <div className="project__details">
                <h4 className="project__details-title">What we’re building & why it matters</h4>
                <div className="project__features">
                  {p.features.map((feature, index) => (
                    <article className="project-feature" key={feature.title}>
                      <p className="project-feature__number">{String(index + 1).padStart(2, '0')}</p>
                      <h5>{feature.title}</h5>
                      <p className="project-feature__description">{feature.description}</p>
                      <p className="project-feature__impact"><strong>Impact</strong> {feature.impact}</p>
                    </article>
                  ))}
                </div>
                <p className="project-goal"><strong>Our goal</strong>{p.goal}</p>
              </div>
            )}
          </article>
        ))}
      </div>

    </Section>
  );
}
