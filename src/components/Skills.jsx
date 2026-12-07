import Section from './Section.jsx';

export default function Skills({ skills }) {
  const base = import.meta.env.BASE_URL;

  return (
    <Section id="skills" title="Skills" className="skills-section">
      <div className="skills-layout">
        <div className="skills-layout__table">
          <div className="skills-table-wrap">
            <table className="skills-table">
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Skills &amp; tools</th>
                  <th scope="col">Artwork</th>
                </tr>
              </thead>
              <tbody>
                {skills.map((skill) => (
                  <tr key={skill.group}>
                    <th scope="row">{skill.group}</th>
                    <td>
                      <p className="skill-table__items">{skill.items.join(' · ')}</p>
                    </td>
                    <td>
                      <div className="skill-table__art" aria-label={`Artwork for ${skill.group}`}>
                        {skill.images.map((image) => (
                          <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <figure className="skills-layout__art">
          <img
            src={`${base}images/skills-illustration.png`}
            alt="Anime-style warrior in a flowing green cloak, shown beside the skills list"
            width="1536"
            height="1024"
            loading="lazy"
          />
        </figure>
      </div>
    </Section>
  );
}
