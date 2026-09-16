import { useEffect, useRef, useState } from 'react';
import FadeIn from '../components/FadeIn';
import ProjectPoster from '../components/ProjectPoster';
import { projects } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ProjectsSection = () => {
  const [activeName, setActiveName] = useState(projects[0].name);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-6xl">
        {projects.map((project, i) => (
          <ProjectPoster
            key={project.slug}
            project={project}
            index={i}
            totalCards={projects.length}
            onActiveChange={setActiveName}
          />
        ))}
      </div>

      {!reducedMotion && inView && (
        <div className="pointer-events-none fixed bottom-6 left-6 z-30 text-xs uppercase tracking-widest text-[#D7E2EA]/50">
          Now viewing -- {activeName}
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
