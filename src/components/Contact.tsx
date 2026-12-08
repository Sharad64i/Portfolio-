import type { SocialLink } from '../types';
import Section from './Section';

interface ContactProps {
  email: string;
  socials: SocialLink[];
  resume: string;
}

interface ContactLink {
  label: string;
  value: string;
  action: string;
  href: string;
  external?: boolean;
  download?: boolean;
}

export default function Contact({ email, socials, resume }: ContactProps) {
  const base = import.meta.env.BASE_URL;
  const profileNames: Record<string, string> = {
    GitHub: 'Sharad64i',
    LinkedIn: 'Sharad Krishna Singh',
    LeetCode: 'Shara64e',
    X: '@Sharad64e',
  };
  const actionLabels: Record<string, string> = {
    GitHub: 'View profile ↗',
    LinkedIn: 'Connect ↗',
    LeetCode: 'View profile ↗',
    X: 'Follow ↗',
  };
  const contactLinks: ContactLink[] = [
    { label: 'Email', value: email, action: 'Send message ↗', href: `mailto:${email}` },
    ...socials.map((social) => ({
      label: social.label === 'X' ? 'X / Twitter' : social.label,
      value: profileNames[social.label] || social.href,
      action: actionLabels[social.label] || 'Open profile ↗',
      href: social.href,
      external: true,
    })),
    { label: 'Resume', value: 'PDF', action: 'Download ↗', href: `${base}${resume}`, download: true },
  ];

  return (
    <Section id="contact" title="Contact" className="contact-section">
      <div className="contact-layout">
        <div className="contact-layout__details">
          <p className="contact-section__intro">Have an idea, opportunity, or just want to talk tech? Reach out.</p>
          <div className="contact-table-wrap">
            <table className="contact-table">
              <caption className="visually-hidden">Contact details and profile links</caption>
              <thead>
                <tr><th scope="col">Channel</th><th scope="col">Profile</th><th scope="col">Link</th></tr>
              </thead>
              <tbody>
                {contactLinks.map((link) => (
                  <tr key={link.label}>
                    <th scope="row">{link.label}</th>
                    <td>{link.value}</td>
                    <td>
                      <a
                        className="contact-table__action"
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        download={link.download || undefined}
                      >
                        {link.action}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <figure className="contact-layout__art">
          <img
            src={`${base}images/networking-meetup.png`}
            alt="Anime-style networking meetup: Sharad shares code with new friends"
            width="1753"
            height="897"
            loading="lazy"
          />
        </figure>
      </div>
    </Section>
  );
}
