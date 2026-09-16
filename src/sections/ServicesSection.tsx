import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import FadeIn from '../components/FadeIn';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';

const LEFT_WORDS = ['Technology', 'For a brighter', 'Tomorrow'];
const RIGHT_WORDS = ['Build', 'Automate', 'Analyze', 'Scale'];

const ServicesSection = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            delay: i * 0.08,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          },
        );
      });
    },
    { scope: gridRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="services"
      className="services-bg relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      {/* Ambient halos -- large soft shapes belonging to the background, never in front of content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="svc-halo svc-halo-curve" />
        <div className="svc-halo svc-halo-violet" />
      </div>

      {/* Extremely subtle grid + grain texture, reused from the site's existing design system */}
      <div aria-hidden="true" className="bg-grid-fine pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="relative mb-12 sm:mb-16 md:mb-20">
          <div
            className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-1.5 text-[10px] font-medium uppercase tracking-widest lg:flex"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            <span className="mb-1 h-px w-6 bg-white/15" aria-hidden="true" />
            {LEFT_WORDS.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>

          <div
            className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 items-stretch gap-3 lg:flex"
          >
            <span
              className="w-px"
              style={{ background: 'linear-gradient(to bottom, transparent, #6FD8FF, #B98CFF, transparent)' }}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1.5 text-right text-[10px] font-medium uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {RIGHT_WORDS.map((word) => (
                <span key={word}>{word}</span>
              ))}
            </div>
          </div>

          <div className="text-center">
            <FadeIn y={12}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: '#B98CFF' }}>
                What I Do
              </p>
            </FadeIn>
            <FadeIn delay={0.08} y={16}>
              <h2
                className="font-black uppercase leading-none"
                style={{
                  fontSize: 'clamp(56px, 6vw, 96px)',
                  backgroundImage: 'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 55%, #B98CFF 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                Services
              </h2>
            </FadeIn>
            <FadeIn delay={0.16} y={16}>
              <p
                className="mx-auto mt-5 max-w-lg text-sm leading-relaxed sm:text-base"
                style={{ color: 'rgba(255,255,255,0.65)' }}
              >
                End-to-end solutions at the intersection of data, technology and impact.
                <br />
                From idea to deployment.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Grid: 2 + 2 + 1 full-width */}
        <div ref={gridRef} className="services-grid">
          {services.map((service, i) => (
            <div key={service.number} style={i === services.length - 1 ? { gridColumn: '1 / -1' } : undefined}>
              <ServiceCard
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                service={service}
                wide={i === services.length - 1}
              />
            </div>
          ))}
        </div>

        {/* Bottom micro copy */}
        <div
          className="mt-12 hidden items-start justify-between text-[10px] font-medium uppercase tracking-widest sm:mt-16 md:flex"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          <div className="flex flex-col gap-0.5">
            <span>Solve</span>
            <span>Build</span>
            <span>Improve</span>
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <span>Ideas</span>
            <span>People</span>
            <span>Impact</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
