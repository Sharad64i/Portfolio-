import { Fragment } from 'react';
import Section from './Section.jsx';
import TagList from './TagList.jsx';

export default function Projects({ projects }) {
  return (
    <Section id="projects" title="Projects">
      <div className="project-table-wrap">
        <table className="project-table">
          <caption className="visually-hidden">Project summaries, details, and links</caption>
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col">Overview</th>
              <th scope="col">Links</th>
            </tr>
          </thead>
          {projects.map((project) => (
            <tbody key={project.title}>
              <tr className="project-table__summary">
                <th scope="row" className="project-table__identity">
                  {project.image && (
                    <figure className="project-table__visual">
                      <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    </figure>
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.subtitle}</p>
                  {project.status && <span className="badge">{project.status}</span>}
                </th>
                <td data-label="Overview">
                  <p className="project__desc">{project.description}</p>
                  <TagList items={project.focus || project.tech} />
                </td>
                <td data-label="Links">
                  {project.links.length > 0 ? (
                    <ul className="project__links">
                      {project.links.map((link) => (
                        <li key={link.label}>
                          <a
                            className={link.label === 'Live app' ? 'project__link--primary' : undefined}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="muted small">In development</span>
                  )}
                </td>
              </tr>
              {project.features && (
                <tr className="project-table__details">
                  <td colSpan="3">
                    <h4>What we’re building &amp; why it matters</h4>
                    <table className="feature-table">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">Focus area</th>
                          <th scope="col">What it does</th>
                          <th scope="col">Impact</th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.features.map((feature, index) => (
                          <tr key={feature.title}>
                            <td className="feature-table__number">{String(index + 1).padStart(2, '0')}</td>
                            <th scope="row">{feature.title}</th>
                            <td data-label="What it does">{feature.description}</td>
                            <td data-label="Impact">{feature.impact}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="project-goal"><strong>Our goal</strong>{project.goal}</p>
                  </td>
                </tr>
              )}
            </tbody>
          ))}
        </table>
      </div>
    </Section>
  );
}
