export default function Contact({ email, socials, resume }) {
  const base = import.meta.env.BASE_URL;
  const profileNames = {
    GitHub: 'Sharad64i',
    LinkedIn: 'Sharad Krishna Singh',
    LeetCode: 'Shara64e',
    X: '@Sharad64e',
  };
  const actionLabels = {
    GitHub: 'View profile ↗',
    LinkedIn: 'Connect ↗',
    LeetCode: 'View profile ↗',
    X: 'Follow ↗',
  };
  const contactLinks = [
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

          <div className="contact-links" aria-label="Contact and profile links">
            {contactLinks.map((link) => (
              <a
                className="contact-link-card"
                href={link.href}
                key={link.label}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                download={link.download || undefined}
              >
                <span className="contact-link-card__label">{link.label}</span>
                <strong className="contact-link-card__value">{link.value}</strong>
                <span className="contact-link-card__action">{link.action}</span>
              </a>
            ))}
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
