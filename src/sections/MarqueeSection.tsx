import { useEffect, useRef } from 'react';
import { marqueeLogos } from '../data/marqueeLogos';
import LogoCard from '../components/LogoCard';

const mid = Math.ceil(marqueeLogos.length / 2);
const firstHalf = marqueeLogos.slice(0, mid);
const secondHalf = marqueeLogos.slice(mid);

const tripled = <T,>(arr: T[]): T[] => [...arr, ...arr, ...arr];

const row1Logos = tripled(firstHalf);
const row2Logos = tripled(secondHalf);

const MarqueeSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 200}px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <div ref={row1Ref} className="flex gap-3" style={{ willChange: 'transform' }}>
          {row1Logos.map((logo, i) => (
            <LogoCard key={`row1-${i}`} logo={logo} />
          ))}
        </div>
        <div ref={row2Ref} className="flex gap-3" style={{ willChange: 'transform' }}>
          {row2Logos.map((logo, i) => (
            <LogoCard key={`row2-${i}`} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;
