import { useEffect, useRef } from 'react';
import { Heart } from 'lucide-react';
import PresentationCard from '../components/PresentationCard';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const LEFT_WORDS = ['Data', 'AI', 'Solutions', 'Impact'];
const RIGHT_WORDS = ['People', 'Ideas', 'Technology', 'A Better Tomorrow'];

// Fixed positions (not randomized per render) for the faint drifting background particles.
const PARTICLES = [
  { top: '12%', left: '8%', dx: '14px', dy: '-10px', duration: '17s', delay: '-2s' },
  { top: '22%', left: '92%', dx: '-12px', dy: '10px', duration: '19s', delay: '-6s' },
  { top: '65%', left: '5%', dx: '10px', dy: '14px', duration: '21s', delay: '-1s' },
  { top: '80%', left: '95%', dx: '-14px', dy: '-8px', duration: '16s', delay: '-9s' },
  { top: '8%', left: '45%', dx: '8px', dy: '12px', duration: '18s', delay: '-4s' },
  { top: '90%', left: '30%', dx: '-10px', dy: '-12px', duration: '20s', delay: '-11s' },
  { top: '35%', left: '2%', dx: '12px', dy: '-8px', duration: '15s', delay: '-7s' },
  { top: '50%', left: '98%', dx: '-8px', dy: '10px', duration: '22s', delay: '-3s' },
  { top: '15%', left: '70%', dx: '10px', dy: '10px', duration: '19s', delay: '-13s' },
  { top: '75%', left: '60%', dx: '-12px', dy: '-10px', duration: '17s', delay: '-5s' },
  { top: '5%', left: '20%', dx: '8px', dy: '-14px', duration: '20s', delay: '-8s' },
  { top: '95%', left: '75%', dx: '-10px', dy: '8px', duration: '18s', delay: '-10s' },
];

const PresentationSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const section = sectionRef.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      const t = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const r = Math.round(185 + (111 - 185) * t);
      const g = Math.round(140 + (216 - 140) * t);
      section.style.setProperty('--mouse-x', `${px}%`);
      section.style.setProperty('--mouse-y', `${py}%`);
      section.style.setProperty('--halo-color', `${r}, ${g}, 255`);
    };

    section.addEventListener('mousemove', handleMouseMove);
    return () => section.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col justify-center overflow-hidden px-5 py-14 sm:px-8 md:min-h-screen md:py-16"
      style={{
        background: '#06080D',
        '--mouse-x': '50%',
        '--mouse-y': '50%',
        '--halo-color': '148, 178, 255',
      } as React.CSSProperties}
    >
      {/* Ambient halos -- diffuse, slow-drifting, one behind each column of the card */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="pc-halo pc-halo-left" />
        <div className="pc-halo pc-halo-center" />
        <div className="pc-halo pc-halo-right" />
      </div>

      {/* Faint drifting particles -- at most a dozen, never enough to read as a starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="pc-particle"
            style={{ top: p.top, left: p.left, '--px': p.dx, '--py': p.dy, '--pd': p.duration, animationDelay: p.delay } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Two extremely thin light curves crossing the background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        preserveAspectRatio="none"
        viewBox="0 0 1600 900"
      >
        <defs>
          <linearGradient id="pc-curve-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6FD8FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#6FD8FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#B98CFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pc-curve-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B98CFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#B98CFF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#6FD8FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M 500 40 Q 900 -60 1300 90" fill="none" stroke="url(#pc-curve-1)" strokeWidth="1" />
        <path d="M 1000 860 Q 1350 700 1580 500" fill="none" stroke="url(#pc-curve-2)" strokeWidth="1" />
      </svg>

      {/* Fine background grid, consistent with the site's other sections */}
      <div aria-hidden="true" className="bg-grid-fine pointer-events-none absolute inset-0 opacity-60" />

      {/* Film grain -- reused from the About section's editorial texture */}
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />

      {/* Cursor-following halo -- desktop only */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), rgba(var(--halo-color), 1), transparent 70%)',
            opacity: 0.06,
            mixBlendMode: 'screen',
          }}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* Top bar */}
        <div className="mb-8 flex items-start justify-between sm:mb-10">
          <div className="flex items-center gap-3">
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] uppercase tracking-[0.35em]" style={{ color: '#7F8CA5' }}>
                Portfolio
              </span>
              <span className="text-sm font-bold uppercase tracking-[0.3em]" style={{ color: '#F4F6FB' }}>
                Sami Youssef
              </span>
            </div>
            <span className="hidden h-px w-10 bg-white/15 sm:block" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ background: '#6FD8FF' }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: '#6FD8FF' }} />
            </span>
            <span className="text-[11px] uppercase tracking-[0.25em]" style={{ color: '#A3A9B8' }}>
              Open to opportunities
            </span>
          </div>
        </div>

        {/* Card, flanked by editorial side labels pinned to the viewport edges on large screens */}
        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-1.5 text-xs font-medium uppercase tracking-widest xl:flex" style={{ color: '#6F7686' }}>
            {LEFT_WORDS.map((word) => (
              <span key={word}>{word}</span>
            ))}
            <span className="mt-2 h-px w-6 bg-white/15" aria-hidden="true" />
          </div>

          <PresentationCard />

          <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-1.5 text-right text-xs font-medium uppercase tracking-widest xl:flex" style={{ color: '#6F7686' }}>
            {RIGHT_WORDS.map((word) => (
              <span key={word}>{word}</span>
            ))}
            <span className="mt-2 h-px w-6 self-end bg-white/15" aria-hidden="true" />
          </div>
        </div>

        {/* Thank-you divider -- the portfolio's closing signature */}
        <div className="mt-10 flex items-center justify-center gap-4 sm:mt-12">
          <span className="pc-signature-line w-10" aria-hidden="true" />
          <span className="text-[11px] uppercase tracking-[0.3em]" style={{ color: '#6F7686' }}>
            Thank you for visiting
          </span>
          <span className="pc-signature-line w-10" aria-hidden="true" />
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between text-xs sm:mt-6" style={{ color: '#6F7686' }}>
          <span>&copy; {new Date().getFullYear()} Sami Youssef</span>
          <span className="flex items-center gap-1.5">
            Built with passion <Heart className="h-3.5 w-3.5 fill-[#B98CFF] text-[#B98CFF]" strokeWidth={0} />
          </span>
        </div>
      </div>
    </section>
  );
};

export default PresentationSection;
