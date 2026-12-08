import type { Certification } from '../types';
import Section from './Section';

interface CertificationsProps {
  certifications: Certification[];
}

export default function Certifications({ certifications }: CertificationsProps) {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="list">
        {certifications.map((c) => (
          <li className="list__item split" key={c.name}>
            <p>{c.name}</p>
            <p className="muted small">{c.date}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
