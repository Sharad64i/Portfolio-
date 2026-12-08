import type { SocialLink } from '../types';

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
    <section id="contact" className="contact-page__section">
      <div className="container contact-page__layout">
        <div className="contact-page__copy">
          <header className="contact-page__header">
            <div className="contact-page__meta">
              <p className="contact-page__eyebrow">05 / GET IN TOUCH</p>
              <a className="contact-page__cta" href={`mailto:${email}`}>Open to connect</a>
            </div>
            <h1>Let's connect.</h1>
            <p className="contact-page__intro">Have an idea, opportunity, or just want to talk tech? Reach out.</p>
          </header>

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

        <section className="networking-feature" aria-labelledby="networking-title">
          <div className="networking-feature__heading">
            <h2 id="networking-title">A little networking goes a long way.</h2>
            <a href={`mailto:${email}`}>Let's connect ↗</a>
          </div>
          <figure className="networking-feature__visual">
            <img
              src={`${base}images/networking-meetup.png`}
              alt="Anime-style networking meetup: Sharad shares code with new friends"
              width="1753"
              height="897"
              loading="lazy"
            />
          </figure>
        </section>
      </div>
    </section>
  );
}
