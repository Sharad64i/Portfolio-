import { characterArt } from '../data/content.js';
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
              <TagList items={p.tech} />
            </div>
            {p.image && (
              <figure className="project__visual">
                <img src={p.image} alt={p.imageAlt} loading="lazy" />
              </figure>
            )}
          </article>
        ))}
      </div>

      <div className="character-gallery" aria-labelledby="character-gallery-title">
        <div className="character-gallery__intro">
          <h3 id="character-gallery-title">Character collection</h3>
          <p>A few favorites from my image collection.</p>
        </div>
        <div className="character-gallery__grid">
          {characterArt.map((item) => (
            <figure className="character-gallery__item" key={item.name}>
              <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
              <figcaption>{item.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
