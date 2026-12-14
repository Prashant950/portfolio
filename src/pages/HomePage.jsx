import React from 'react';
import Hero from '../components/Hero';
import MetricsBar from '../components/MetricsBar';
import BentoHighlights from '../components/BentoHighlights';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import CertificationsEducation from '../components/CertificationsEducation';
import Contact from '../components/Contact';
import { TechMarquee } from '../components/MotionPrimitives';

export default function HomePage({ onOpenResume, onSelectProject }) {
  return (
    <>
      <Hero onOpenResume={onOpenResume} />
      <MetricsBar />
      <TechMarquee />
      <BentoHighlights showAboutLink={true} />
      <Experience />
      <Projects
        onSelectProject={onSelectProject}
        isHomePreview={true}
        limit={6}
      />
      <Skills />
      <CertificationsEducation />
      <Contact />
    </>
  );
}
