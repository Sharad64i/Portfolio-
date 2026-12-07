import Section from './Section.jsx';
import TagList from './TagList.jsx';

export default function Skills({ skills }) {
  return (
    <Section id="skills" title="Skills">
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
                  <TagList items={skill.items} />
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
    </Section>
  );
}
