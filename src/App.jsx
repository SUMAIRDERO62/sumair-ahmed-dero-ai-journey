import { useMemo } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ResearchHub from './components/ResearchHub';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import Contact, { Footer } from './components/Contact';
import BackToTop from './components/BackToTop';
import ResumeCenter from './components/ResumeCenter';
import { useGithub } from './hooks/useGithub';
import { buildProjects } from './lib/projects';

export default function App() {
  const gh = useGithub();
  const projects = useMemo(
    () => buildProjects(gh.repos),
    [gh.repos]
  );

  return (
    <div className="min-h-screen text-ink">
      <Nav />
      <main>
        <Hero gh={gh} />
        <About />
        <Skills />
        <Projects projects={projects} gh={gh} />
        <ResearchHub />
        <Experience />
        <Credentials />
        <ResumeCenter />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
