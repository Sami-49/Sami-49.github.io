import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { Project } from '../data/projects';
import ViewProjectButton from './ViewProjectButton';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ProjectPosterProps {
  project: Project;
  index: number;
  totalCards: number;
  onActiveChange?: (name: string) => void;
}

const PHOTO_FILTER = 'contrast(1.08) brightness(0.75) saturate(0.9)';

const ProjectPoster = ({ project, index, totalCards, onActiveChange }: ProjectPosterProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const gradientBorderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const Icon = project.icon;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.02;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const stickyStyle = { '--stack-offset': `${index * 24}px` } as CSSProperties;

  useGSAP(
    () => {
      if (reducedMotion || !wrapperRef.current) return;

      const parallaxTween = gsap.fromTo(
        bgRef.current,
        { y: -30 },
        {
          y: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      const kenBurns = gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        {
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 40%',
            end: 'bottom 40%',
            scrub: true,
          },
        },
      );

      const activeTrigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top 40%',
        end: 'bottom 40%',
        onEnter: () => {
          onActiveChange?.(project.name);
          gsap.to(numberRef.current, { scale: 1.15, duration: 0.4, ease: 'power2.out' });
          gsap.to(gradientBorderRef.current, { opacity: 1, duration: 0.4 });
        },
        onEnterBack: () => {
          onActiveChange?.(project.name);
          gsap.to(numberRef.current, { scale: 1.15, duration: 0.4, ease: 'power2.out' });
          gsap.to(gradientBorderRef.current, { opacity: 1, duration: 0.4 });
        },
        onLeave: () => {
          gsap.to(numberRef.current, { scale: 1, duration: 0.4, ease: 'power2.out' });
          gsap.to(gradientBorderRef.current, { opacity: 0, duration: 0.4 });
        },
        onLeaveBack: () => {
          gsap.to(numberRef.current, { scale: 1, duration: 0.4, ease: 'power2.out' });
          gsap.to(gradientBorderRef.current, { opacity: 0, duration: 0.4 });
        },
      });

      return () => {
        parallaxTween.kill();
        kenBurns.kill();
        activeTrigger.kill();
      };
    },
    { dependencies: [reducedMotion], scope: wrapperRef },
  );

  return (
    <div ref={wrapperRef} className="h-[85vh]">
      <motion.div
        ref={cardRef}
        className="project-card-sticky relative h-[68vh] overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] sm:h-[72vh] sm:rounded-[50px] md:h-[76vh] md:rounded-[60px]"
        style={{ scale, ...stickyStyle }}
      >
        <div
          ref={gradientBorderRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-[40px] opacity-0 sm:rounded-[50px] md:rounded-[60px]"
          style={{
            padding: 2,
            background: 'linear-gradient(180deg, #B98CFF 0%, #6FD8FF 100%)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Background layer -- oversized wrapper prevents parallax/kenburns from revealing edges */}
        <div className="absolute inset-0 overflow-hidden">
          <div ref={bgRef} className="absolute inset-x-0" style={{ top: -30, bottom: -30 }}>
            {project.photo ? (
              <img
                src={project.photo}
                alt={project.name}
                className="h-full w-full object-cover"
                style={{ filter: PHOTO_FILTER }}
                loading="lazy"
              />
            ) : (
              <div
                className="relative h-full w-full overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${project.gradientFrom} 0%, ${project.accentColor} 100%)` }}
              >
                <div className="project-pattern-overlay absolute inset-0" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[-4%] right-[-2%] select-none whitespace-nowrap font-black uppercase leading-none text-white"
                  style={{ fontSize: 'clamp(4rem, 16vw, 220px)', opacity: 0.14, letterSpacing: '-0.02em' }}
                >
                  {project.name.split(' --')[0]}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Legibility scrim -- when the photo has a brand logo baked into its bottom-right
            corner, the scrim leans left so the logo stays visible instead of being darkened. */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: project.preserveLogoCorner
              ? 'linear-gradient(to top, rgba(12,12,12,0.9) 0%, rgba(12,12,12,0.4) 42%, transparent 75%), linear-gradient(to right, rgba(12,12,12,0.65) 0%, rgba(12,12,12,0.15) 45%, transparent 70%)'
              : 'linear-gradient(to top, rgba(12,12,12,0.9) 0%, rgba(12,12,12,0.45) 42%, rgba(12,12,12,0.1) 70%, transparent 100%), linear-gradient(to bottom, rgba(12,12,12,0.55) 0%, transparent 30%)',
          }}
        />

        {/* Campaign-style tag: category + year + number (top-left) */}
        <div className="absolute left-0 top-0 z-20 flex items-center gap-3 p-6 sm:p-8 md:p-10">
          <span ref={numberRef} className="inline-block font-black leading-none text-[#D7E2EA]" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
            {project.number}
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/70 sm:text-sm">{project.category}</span>
            {project.year && <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/45 sm:text-xs">{project.year}</span>}
          </div>
        </div>

        {/* Status (top-right) */}
        <div className="absolute right-0 top-0 z-20 p-6 sm:p-8 md:p-10">
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/40 px-4 py-2 text-[10px] font-medium uppercase tracking-widest text-[#D7E2EA]/70 sm:px-5 sm:text-xs ${
              project.status === 'in-progress' ? 'status-pulse' : ''
            }`}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            {project.status === 'in-progress' ? 'In Progress' : project.status === 'live' ? 'Live' : 'Internal'}
          </span>
        </div>

        {/* Ad copy + CTA (bottom) */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-4 p-6 sm:gap-5 sm:p-8 md:p-10">
          <div className="max-w-2xl">
            <h3 className="font-black uppercase leading-[0.95] text-white" style={{ fontSize: 'clamp(1.6rem, 4.5vw, 3.5rem)', textShadow: '0 2px 24px rgba(0,0,0,0.4)' }}>
              {project.name}
            </h3>
            <p className="mt-3 max-w-xl text-base font-light text-[#D7E2EA] sm:text-lg" style={{ opacity: 0.9 }}>
              {project.tagline}
            </p>
          </div>
          <div>
            <ViewProjectButton to={`/projects/${project.slug}`} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectPoster;
