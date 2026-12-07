export default function Contact({ email, socials }) {
  const x = socials.find((social) => social.label === 'X');
  const handle = x ? '@' + x.href.split('/').pop() : '';

  return (
    <section id="contact" className="contact-page__section">
      <div className="container contact-page__layout">
        <div className="contact-page__copy">
          <a className="contact-page__cta" href={`mailto:${email}`}>
            <span aria-hidden="true">✉</span> Get in Touch
          </a>
          <h1>Contact<span className="contact-page__spark" aria-hidden="true">✳</span></h1>
          <p className="contact-page__intro">Reach me by email or on X.</p>

          <dl className="contact-card">
            <div className="contact-card__row">
              <dt><span className="contact-card__icon contact-card__icon--mail" aria-hidden="true">✉</span> Gmail</dt>
              <dd><a href={`mailto:${email}`}>{email}</a></dd>
              <a className="contact-card__action" href={`mailto:${email}`} aria-label="Send an email">↗</a>
            </div>
            {x && (
              <div className="contact-card__row">
                <dt><span className="contact-card__icon" aria-hidden="true">𝕏</span> X</dt>
                <dd><a href={x.href} target="_blank" rel="noopener noreferrer">{handle}</a></dd>
                <a className="contact-card__action" href={x.href} target="_blank" rel="noopener noreferrer" aria-label="Open X profile">↗</a>
              </div>
            )}
          </dl>
        </div>

        <figure className="contact-page__visual">
          <img
            src={`${import.meta.env.BASE_URL}images/sharad_anime_cutout.svg`}
            alt="Anime-style illustration of Sharad with creative stationery and art details"
            width="1427"
            height="1060"
          />
        </figure>
      </div>
    </section>
  );
}
