import Section from './Section.jsx';
import TagList from './TagList.jsx';

export default function Skills({ skills }) {
  return (
    <Section id="skills" title="Skills">
      <div className="skills-grid">
        {skills.map((s) => (
          <article className="skill-card" key={s.group}>
            <div className="skill-card__content">
              <h3>{s.group}</h3>
              <TagList items={s.items} />
            </div>
            <div className="skill-card__art" aria-label={`Artwork for ${s.group}`}>
              {s.images.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
