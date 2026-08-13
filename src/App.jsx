import { useMemo } from 'react';
import GradientMesh from './components/GradientMesh';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import { useActiveSection } from './hooks/useActiveSection';
import { NAV_LINKS } from './data/placeholders';
import styles from './App.module.css';

export default function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((l) => l.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className={styles.app}>
      <GradientMesh />
      <ScrollProgress />
      <Navbar activeSection={activeSection} />

      <main className={styles.main}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}
