export default function Contact({ email, socials, resume }) {
  const profileNames = {
    GitHub: 'Sharad64i',
    LinkedIn: 'Sharad Krishna Singh',
    LeetCode: 'Shara64e',
    X: '@Sharad64e',
  };

  return (
    <section id="contact" className="contact-page__section">
      <div className="container contact-page__layout">
        <div className="contact-page__copy">
          <a className="contact-page__cta" href={`mailto:${email}`}>
            <span aria-hidden="true">✉</span> Get in Touch
          </a>
          <h1>Contact<span className="contact-page__spark" aria-hidden="true">✳</span></h1>
          <p className="contact-page__intro">Reach me by email or find me across my profiles.</p>

          <div className="contact-card">
            <table className="contact-table">
              <caption className="visually-hidden">Contact details, profiles, and resume</caption>
              <thead>
                <tr><th scope="col">Channel</th><th scope="col">Profile</th><th scope="col">Link</th></tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Email</th>
                  <td>{email}</td>
                  <td><a className="contact-table__action" href={`mailto:${email}`}>Send ↗</a></td>
                </tr>
                {socials.map((social) => (
                  <tr key={social.label}>
                    <th scope="row">{social.label}</th>
                    <td>{profileNames[social.label] || social.href}</td>
                    <td><a className="contact-table__action" href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${social.label} profile in a new tab`}>Open ↗</a></td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Resume</th>
                  <td>PDF</td>
                  <td><a className="contact-table__action" href={`${import.meta.env.BASE_URL}${resume}`} download>Download ↓</a></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <figure className="contact-page__visual">
          <img
            src={`${import.meta.env.BASE_URL}images/contact-chase-scene.png`}
            alt="Anime-style illustration of friends chasing Sharad as he carries a laptop"
            width="1756"
            height="896"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}
