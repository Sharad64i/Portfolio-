import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import useTheme from './hooks/useTheme.js';
import {
  profile,
  socials,
  email,
  navItems,
  skills,
  projects,
  experience,
  education,
  certifications,
} from './data/content.js';

export default function App() {
  const { theme, toggle } = useTheme();
  const getPage = () => {
    const page = window.location.hash.replace(/^#\/?/, '').split('/')[0];
    return navItems.some((item) => item.page === page) ? page : 'about';
  };
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const updatePage = () => {
      if (window.location.hash.startsWith('#/')) setPage(getPage());
    };
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);

  useEffect(() => {
    const titles = { about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact' };
    document.title = `${titles[page]} — ${profile.name}`;
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar items={navItems} page={page} theme={theme} onToggleTheme={toggle} />
      <main id="main-content" className={`page page--${page}`} key={page}>
        {page === 'about' && <Hero profile={profile} socials={socials} />}
        {page === 'skills' && <Skills skills={skills} />}
        {page === 'projects' && <Projects projects={projects} />}
        {page === 'experience' && (
          <>
            <Experience experience={experience} />
            <Education education={education} />
            <Certifications certifications={certifications} />
          </>
        )}
        {page === 'contact' && <Contact email={email} socials={socials} />}
      </main>
      <Footer name={profile.name} socials={socials} email={email} />
    </>
  );
}
