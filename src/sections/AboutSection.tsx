import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { milestones } from '../data/milestones';
import FadeIn from '../components/FadeIn';
import MilestoneBackground from '../components/MilestoneBackground';
import SplitFlapYear, { type SplitFlapYearHandle } from '../components/SplitFlapYear';

const DEFAULT_ACCENT = 'linear-gradient(90deg, #B98CFF, #6FD8FF)';

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const screenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);
  const threadMarkerRef = useRef<HTMLSpanElement>(null);
  const stationRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const accentLineRef = useRef<HTMLSpanElement>(null);
  const splitFlapRef = useRef<SplitFlapYearHandle>(null);
  const activeIndex = useRef(0);
  const reducedMotion = usePrefersReducedMotion();

  const setStationState = (i: number, active: boolean) => {
    const dot = stationRefs.current[i];
    if (!dot) return;
    const accentColor = milestones[i].accentColor;
    dot.style.width = active ? '6px' : '4px';
    dot.style.height = active ? '6px' : '4px';
    dot.style.opacity = active ? '1' : '0.25';
    dot.style.background = active ? (accentColor ?? 'linear-gradient(180deg, #B98CFF, #6FD8FF)') : '#D7E2EA';
  };

  useGSAP(
    () => {
      if (reducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        screenRefs.current.forEach((el, i) => {
          if (!el) return;
          gsap.set(el, { opacity: i === 0 ? 1 : 0 });
        });
        if (counterRef.current) counterRef.current.textContent = '01';
        if (threadMarkerRef.current) gsap.set(threadMarkerRef.current, { top: '0%' });
        if (accentLineRef.current) accentLineRef.current.style.background = milestones[0].accentColor ?? DEFAULT_ACCENT;
        milestones.forEach((_, i) => setStationState(i, i === 0));
        if (pulseRef.current) gsap.set(pulseRef.current, { opacity: 0 });

        if (chevronRef.current) {
          gsap.to(chevronRef.current, { y: 4, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }

        activeIndex.current = 0;
        let currentTl: gsap.core.Timeline | null = null;

        const goTo = (idx: number) => {
          const prev = activeIndex.current;
          if (idx === prev) return;
          activeIndex.current = idx;

          if (currentTl) currentTl.kill();

          screenRefs.current.forEach((el, i) => {
            if (!el || i === prev || i === idx) return;
            gsap.set(el, { opacity: 0 });
          });

          const outEl = screenRefs.current[prev];
          const inEl = screenRefs.current[idx];

          const tl = gsap.timeline();
          currentTl = tl;

          if (outEl) {
            tl.to(outEl, { opacity: 0, duration: 0.35, ease: 'power2.inOut' }, 0);
          }
          if (inEl) {
            gsap.set(inEl, { opacity: 0 });
            tl.to(inEl, { opacity: 1, duration: 0.35, ease: 'power2.inOut' }, 0);

            const headline = inEl.querySelector('[data-headline]');
            if (headline) {
              gsap.set(headline, { opacity: 0 });
              tl.to(headline, { opacity: 1, duration: 0.35, ease: 'power2.inOut' }, 0.1);
            }
          }

          if (counterRef.current) counterRef.current.textContent = String(idx + 1).padStart(2, '0');
          if (accentLineRef.current) accentLineRef.current.style.background = milestones[idx].accentColor ?? DEFAULT_ACCENT;
          splitFlapRef.current?.setYear(milestones[idx].year);

          milestones.forEach((_, i) => setStationState(i, i === idx));

          if (pulseRef.current) {
            const fromPct = ((prev + 0.5) / milestones.length) * 100;
            const toPct = ((idx + 0.5) / milestones.length) * 100;
            gsap.killTweensOf(pulseRef.current);
            gsap.set(pulseRef.current, { top: `${fromPct}%`, opacity: 1 });
            gsap.to(pulseRef.current, { top: `${toPct}%`, opacity: 0.15, duration: 0.4, ease: 'power2.out' });
          }
        };

        const st = ScrollTrigger.create({
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${milestones.length * window.innerHeight}`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (threadMarkerRef.current) {
              gsap.set(threadMarkerRef.current, { top: `${self.progress * 100}%` });
            }
            const idx = Math.min(milestones.length - 1, Math.floor(self.progress * milestones.length));
            goTo(idx);
          },
        });

        return () => st.kill();
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section id="about" ref={sectionRef} className="relative bg-[#0C0C0C]">
      <div ref={pinRef} className={reducedMotion ? 'hidden' : 'relative hidden h-screen md:block'}>
        {milestones.map((m, i) => (
          <div
            key={m.year + m.title}
            ref={(el) => {
              screenRefs.current[i] = el;
            }}
            className="absolute inset-0"
          >
            <MilestoneBackground milestone={m} />
            <div className="absolute inset-0 z-10 flex flex-col justify-end p-[6%] md:p-[7%] lg:p-[8%]">
              <div className="max-w-4xl" data-headline>
                <h3
                  className="font-black uppercase leading-[0.95] text-white"
                  style={{ fontSize: 'clamp(2.5rem, 8vw, 6.5rem)', textShadow: '0 2px 24px rgba(0,0,0,0.4)' }}
                >
                  {m.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm font-light text-[#D7E2EA]/70 sm:text-base">{m.description}</p>
                {m.tags && (
                  <p className="mt-3 text-xs uppercase tracking-wide text-[#D7E2EA]/50">{m.tags.join(' · ')}</p>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Persistent split-flap year -- single shared instance, only changed digits flip */}
        <div className="pointer-events-none absolute left-0 top-0 z-30 flex items-center gap-3 p-[6%] md:p-[7%] lg:p-[8%]">
          <span ref={accentLineRef} className="h-[2px] w-6" style={{ background: DEFAULT_ACCENT }} />
          <SplitFlapYear ref={splitFlapRef} initialYear={milestones[0].year} />
        </div>

        {/* Persistent vertical thread -- constant across every milestone, never fades or resets */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 z-20"
          style={{ left: '6%', width: '2px', background: 'rgba(215, 226, 234, 0.15)' }}
          aria-hidden="true"
        >
          {milestones.map((m, i) => (
            <span
              key={m.year + m.title}
              ref={(el) => {
                stationRefs.current[i] = el;
              }}
              className="absolute rounded-full"
              style={{
                left: '50%',
                top: `${((i + 0.5) / milestones.length) * 100}%`,
                width: '4px',
                height: '4px',
                background: '#D7E2EA',
                opacity: 0.25,
                transform: 'translate(-50%, -50%)',
                transition: 'width 0.3s ease, height 0.3s ease, opacity 0.3s ease, background 0.3s ease',
              }}
            />
          ))}

          <span
            ref={pulseRef}
            className="absolute rounded-full"
            style={{
              left: '50%',
              top: '0%',
              width: '8px',
              height: '8px',
              background: '#D7E2EA',
              boxShadow: '0 0 8px rgba(185,140,255,0.7), 0 0 8px rgba(111,216,255,0.7)',
              opacity: 0,
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }}
          />

          <span
            ref={threadMarkerRef}
            className="absolute"
            style={{
              left: '50%',
              top: '0%',
              width: '12px',
              height: '2px',
              background: '#D7E2EA',
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>

        <div className="pointer-events-none absolute bottom-[6%] right-[6%] z-20 flex flex-col items-end gap-2 md:bottom-[7%] md:right-[7%] lg:bottom-[8%] lg:right-[8%]">
          <div className="text-sm tracking-wide">
            <span ref={counterRef} style={{ color: '#D7E2EA' }}>
              01
            </span>
            <span style={{ color: 'rgba(215,226,234,0.4)' }}> &mdash; {String(milestones.length).padStart(2, '0')}</span>
          </div>
          <ChevronDown ref={chevronRef} className="h-4 w-4" style={{ color: '#D7E2EA', opacity: 0.4 }} />
        </div>
      </div>

      <div className={reducedMotion ? 'flex flex-col' : 'flex flex-col md:hidden'}>
        {milestones.map((m) => (
          <FadeIn key={m.year + m.title} y={0} duration={0.9}>
            <div className="relative h-screen w-full">
              <MilestoneBackground milestone={m} />
              <div className="absolute inset-0 z-10 flex flex-col justify-between p-[5%]">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-6" style={{ background: m.accentColor ?? DEFAULT_ACCENT }} />
                  <SplitFlapYear initialYear={m.year} />
                </div>

                <div className="max-w-4xl">
                  <h3
                    className="font-black uppercase leading-[0.95] text-white"
                    style={{ fontSize: 'clamp(2rem, 10vw, 3rem)', textShadow: '0 2px 24px rgba(0,0,0,0.4)' }}
                  >
                    {m.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm font-light text-[#D7E2EA]/70">{m.description}</p>
                  {m.tags && (
                    <p className="mt-3 text-xs uppercase tracking-wide text-[#D7E2EA]/50">{m.tags.join(' · ')}</p>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
