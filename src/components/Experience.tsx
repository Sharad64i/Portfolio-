import type { ExperienceEntry } from '../types';
import Section from './Section';
import TagList from './TagList';

interface ExperienceProps {
  experience: ExperienceEntry[];
}

export default function Experience({ experience }: ExperienceProps) {
  return (
    <Section id="experience" title="Experience">
      <div className="stack">
        {experience.map((e) => (
          <article key={e.company + e.period}>
            <header className="split">
              <p>
                <strong>{e.role}</strong>, {e.company}
              </p>
              <p className="muted small">
                {e.period} | {e.location}
              </p>
            </header>
            <ul className="bullets">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <TagList items={e.tech} />
          </article>
        ))}
      </div>
    </Section>
  );
}
