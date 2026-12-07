import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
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
  const getRoute = () => {
    const projectMatch = window.location.hash.match(/^#\/projects\/([^/]+)$/);
    return projectMatch
      ? { page: 'projects', projectSlug: projectMatch[1] }
      : { page: 'single', projectSlug: null };
  };
  const [route, setRoute] = useState(getRoute);
  const activeProject = projects.find((project) => project.slug === route.projectSlug);

  useEffect(() => {
    const updatePage = () => {
      setRoute(getRoute());
    };
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);

  useEffect(() => {
    document.title = `${activeProject?.title || 'Portfolio'} — ${profile.name}`;
    if (route.projectSlug) window.scrollTo(0, 0);
    else {
      const anchor = window.location.hash.match(/^#\/?([^/]+)$/)?.[1]
        || window.location.hash.match(/^#([^/].*)$/)?.[1];
      if (anchor) document.getElementById(anchor)?.scrollIntoView();
    }
  }, [route.page, route.projectSlug]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar items={navItems} page={route.page} theme={theme} onToggleTheme={toggle} />
      <main id="main-content" className={`page page--${route.page}`} key={`${route.page}:${route.projectSlug || ''}`}>
        {route.page === 'projects' && activeProject ? (
          <ProjectDetail project={activeProject} />
        ) : (
          <>
            <Hero profile={profile} socials={socials} />
            <Skills skills={skills} />
            <Projects projects={projects} />
            <Experience experience={experience} />
            <Education education={education} />
            <Certifications certifications={certifications} />
            <Contact email={email} socials={socials} resume={profile.resume} />
          </>
        )}
      </main>
      <Footer name={profile.name} socials={socials} email={email} page={route.page} />
    </>
  );
}
