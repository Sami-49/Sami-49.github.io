import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../sections/HeroSection';
import MarqueeSection from '../sections/MarqueeSection';
import PresentationSection from '../sections/PresentationSection';
import AboutSection from '../sections/AboutSection';
import ServicesSection from '../sections/ServicesSection';
import ProjectsSection from '../sections/ProjectsSection';
import LetterboxBeat from '../components/LetterboxBeat';
import { ScrollTrigger } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const HomePage = () => {
  const location = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Re-measure pinned sections after (re)mounting this page -- e.g. when
    // navigating back from a project detail route.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (location.hash !== '#projects') return;
    const id = requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B98CFF" />
            <stop offset="100%" stopColor="#6FD8FF" />
          </linearGradient>
        </defs>
      </svg>

      <HeroSection />
      <MarqueeSection />
      <PresentationSection />
      <LetterboxBeat />
      <AboutSection />
      <LetterboxBeat />
      <ServicesSection />
      <LetterboxBeat />
      <ProjectsSection />
    </>
  );
};

export default HomePage;
