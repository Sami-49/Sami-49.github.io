import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const LetterboxBeat = () => {
  const markerRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !markerRef.current) return;

      gsap.set(topBarRef.current, { y: '-60vh' });
      gsap.set(bottomBarRef.current, { y: '60vh' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: markerRef.current,
          start: 'top 70%',
          end: 'top 30%',
          scrub: 0.4,
        },
      });

      tl.to([topBarRef.current], { y: '0vh', duration: 0.5, ease: 'power2.inOut' }, 0)
        .to([bottomBarRef.current], { y: '0vh', duration: 0.5, ease: 'power2.inOut' }, 0)
        .to([topBarRef.current], { y: '-60vh', duration: 0.5, ease: 'power2.inOut' }, 0.55)
        .to([bottomBarRef.current], { y: '60vh', duration: 0.5, ease: 'power2.inOut' }, 0.55);

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === markerRef.current) st.kill();
        });
      };
    },
    { dependencies: [reducedMotion] },
  );

  if (reducedMotion) return null;

  return (
    <div ref={markerRef} aria-hidden="true" className="relative h-0 w-full">
      <div
        ref={topBarRef}
        className="pointer-events-none fixed left-0 z-40 h-[4vh] w-full bg-[#0C0C0C]"
        style={{ top: 'calc(50% - 5vh)' }}
      />
      <div
        ref={bottomBarRef}
        className="pointer-events-none fixed left-0 z-40 h-[4vh] w-full bg-[#0C0C0C]"
        style={{ bottom: 'calc(50% - 5vh)' }}
      />
    </div>
  );
};

export default LetterboxBeat;
