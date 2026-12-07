import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import GitHubActivity from './components/GitHubActivity.jsx';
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
  githubActivity,
  experience,
  education,
  certifications,
} from './data/content.js';

export default function App() {
  const { theme, toggle } = useTheme();
  const getRoute = () => {
    const [requestedPage, requestedProject] = window.location.hash.replace(/^#\/?/, '').split('/');
    const page = navItems.some((item) => item.page === requestedPage) ? requestedPage : 'about';
    return { page, projectSlug: page === 'projects' ? requestedProject || null : null };
  };
  const [route, setRoute] = useState(getRoute);
  const activeProject = projects.find((project) => project.slug === route.projectSlug);

  useEffect(() => {
    const updatePage = () => {
      if (window.location.hash.startsWith('#/')) setRoute(getRoute());
    };
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);

  useEffect(() => {
    const titles = { about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact' };
    document.title = `${activeProject?.title || titles[route.page]} — ${profile.name}`;
    window.scrollTo(0, 0);
  }, [route.page, route.projectSlug]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar items={navItems} page={route.page} theme={theme} onToggleTheme={toggle} />
      <main id="main-content" className={`page page--${route.page}`} key={`${route.page}:${route.projectSlug || ''}`}>
        {route.page === 'about' && (
          <>
            <Hero profile={profile} socials={socials} />
            <GitHubActivity activity={githubActivity} profileUrl={socials[0].href} />
          </>
        )}
        {route.page === 'skills' && <Skills skills={skills} />}
        {route.page === 'projects' && (activeProject ? <ProjectDetail project={activeProject} /> : <Projects projects={projects} />)}
        {route.page === 'experience' && (
          <>
            <Experience experience={experience} />
            <Education education={education} />
            <Certifications certifications={certifications} />
          </>
        )}
        {route.page === 'contact' && <Contact email={email} socials={socials} />}
      </main>
      <Footer name={profile.name} socials={socials} email={email} />
    </>
  );
}
