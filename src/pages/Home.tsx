import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToPosition } from '@/utils/smoothScroll';
import { scrollToId } from '@/utils/helpers';
import { SEO } from '@/components/common/SEO';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Achievements } from '@/components/sections/Achievements';
import { Education } from '@/components/sections/Education';
import { Certifications } from '@/components/sections/Certifications';
import { Volunteering } from '@/components/sections/Volunteering';
import { TechStack } from '@/components/sections/TechStack';
import { Contact } from '@/components/sections/Contact';

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    scrollToPosition(0, { instant: true });
    window.dispatchEvent(new Event('scroll'));

    // Links such as /#contact: wait for layout, then scroll to the section.
    if (!hash) return;
    const frame = requestAnimationFrame(() => scrollToId(hash));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <SEO
        title="Sahim Sakir — Senior Software Engineer"
        image="/og-cover.png"
        description="Portfolio of Sahim Sakir, a Senior Software Engineer with 5+ years of experience specializing in Laravel, PHP, AWS, Docker and scalable backend architecture."
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Education />
      <Certifications />
      <Volunteering />
      <TechStack />
      <Contact />
    </>
  );
}
