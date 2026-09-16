import { useEffect, useRef, useState } from 'react';
import { milestones } from '../data/milestones';

const ScrollProgress = () => {
  const fillRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);
  const [activeMilestone, setActiveMilestone] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
      }

      const aboutEl = document.getElementById('about');
      if (aboutEl && window.innerWidth >= 768) {
        const pinStart = aboutEl.getBoundingClientRect().top + window.scrollY;
        const pinEnd = pinStart + milestones.length * window.innerHeight;
        if (window.scrollY >= pinStart && window.scrollY <= pinEnd) {
          const local = (window.scrollY - pinStart) / (pinEnd - pinStart);
          const idx = Math.min(milestones.length - 1, Math.max(0, Math.floor(local * milestones.length)));
          setActiveMilestone(idx);
        } else {
          setActiveMilestone(null);
        }
      } else {
        setActiveMilestone(null);
      }

      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-4 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-2">
      {activeMilestone !== null && (
        <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">
          {String(activeMilestone + 1).padStart(2, '0')} / {String(milestones.length).padStart(2, '0')}
        </span>
      )}
      <div
        aria-hidden="true"
        className="relative h-[40vh] w-[2px]"
        style={{ background: 'rgba(215, 226, 234, 0.08)' }}
      >
        <div
          ref={fillRef}
          className="h-full w-full origin-top"
          style={{
            background: 'linear-gradient(180deg, #B98CFF 0%, #6FD8FF 100%)',
            boxShadow: '0 0 12px rgba(185, 140, 255, 0.4)',
            transform: 'scaleY(0)',
          }}
        />
      </div>
    </div>
  );
};

export default ScrollProgress;
