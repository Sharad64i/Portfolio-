import type { Profile, SocialLink } from '../types';

interface HeroProps {
  profile: Profile;
  socials: SocialLink[];
}

export default function Hero({ profile, socials }: HeroProps) {
  const base = import.meta.env.BASE_URL;
  return (
    <section id="about" className="hero hero--illustration">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="hero__eyebrow"><span /> ABOUT ME</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View Projects
            </a>
            <a className="btn" href={`${base}resume/`}>
              View Resume
            </a>
            <a className="btn" href={`${base}${profile.resume}`} download>
              Download Resume
            </a>
          </div>

          <ul className="socials" aria-label="Social links">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__image hero__image--illustration">
            <img src={`${base}${profile.image}`} alt={profile.imageAlt} width="1465" height="1073" />
          </div>
          <p className="hero__image-note"><span>01</span> A little about my journey</p>
        </div>
      </div>
    </section>
  );
}
