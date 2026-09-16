import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type CSSProperties } from 'react';
import { gsap } from '../lib/gsap';

const CARD_W = 44;
const CARD_H = 60;
const HALF_H = CARD_H / 2;

const cardStyle: CSSProperties = {
  position: 'relative',
  width: CARD_W,
  height: CARD_H,
  background: '#16161A',
  border: '0.5px solid rgba(215,226,234,0.15)',
  overflow: 'hidden',
};

const glyphStyle = (half: 'top' | 'bottom'): CSSProperties => ({
  position: 'absolute',
  top: half === 'top' ? 0 : -HALF_H,
  left: 0,
  right: 0,
  height: CARD_H,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 32,
  fontWeight: 900,
  color: '#D7E2EA',
});

const halfSlotStyle = (half: 'top' | 'bottom'): CSSProperties => ({
  position: 'absolute',
  left: 0,
  right: 0,
  height: HALF_H,
  overflow: 'hidden',
  ...(half === 'top' ? { top: 0 } : { bottom: 0 }),
});

interface DigitHandle {
  flipTo: (next: string) => void;
}

const SplitFlapDigit = forwardRef<DigitHandle, { initial: string }>(({ initial }, ref) => {
  const [current, setCurrent] = useState(initial);
  const [flip, setFlip] = useState<{ from: string; to: string } | null>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const bottomFlapRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    flipTo(next: string) {
      setCurrent((prev) => {
        if (next === prev) return prev;
        setFlip({ from: prev, to: next });
        return prev;
      });
    },
  }));

  useEffect(() => {
    if (!flip || !topFlapRef.current || !bottomFlapRef.current) return;

    gsap.set(topFlapRef.current, { rotateX: 0 });
    gsap.set(bottomFlapRef.current, { rotateX: 90 });

    const tl = gsap.timeline({
      onComplete: () => {
        setCurrent(flip.to);
        setFlip(null);
      },
    });
    tl.to(topFlapRef.current, { rotateX: -90, duration: 0.15, ease: 'power1.in' }, 0);
    tl.to(bottomFlapRef.current, { rotateX: 0, duration: 0.15, ease: 'power1.out' }, 0.15);

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flip]);

  return (
    <div style={{ ...cardStyle, perspective: 240 }}>
      {/* Resting layers */}
      <div style={halfSlotStyle('top')}>
        <div style={glyphStyle('top')}>{flip ? flip.to : current}</div>
      </div>
      <div style={halfSlotStyle('bottom')}>
        <div style={glyphStyle('bottom')}>{flip ? flip.from : current}</div>
      </div>

      {/* Mechanical flap overlay -- only present while animating */}
      {flip && (
        <>
          <div
            ref={topFlapRef}
            style={{
              ...halfSlotStyle('top'),
              transformOrigin: 'bottom',
              backfaceVisibility: 'hidden',
              background: '#16161A',
            }}
          >
            <div style={glyphStyle('top')}>{flip.from}</div>
          </div>
          <div
            ref={bottomFlapRef}
            style={{
              ...halfSlotStyle('bottom'),
              transformOrigin: 'top',
              backfaceVisibility: 'hidden',
              background: '#16161A',
            }}
          >
            <div style={glyphStyle('bottom')}>{flip.to}</div>
          </div>
        </>
      )}

      {/* Hinge line */}
      <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: '#0C0C0C' }} />
    </div>
  );
});
SplitFlapDigit.displayName = 'SplitFlapDigit';

export interface SplitFlapYearHandle {
  setYear: (year: string) => void;
}

interface SplitFlapYearProps {
  initialYear: string;
}

const SplitFlapYear = forwardRef<SplitFlapYearHandle, SplitFlapYearProps>(({ initialYear }, ref) => {
  const yearRef = useRef(initialYear);
  const digitRefs = useRef<Map<number, DigitHandle>>(new Map());
  const [chars, setChars] = useState(() => initialYear.split(''));

  useImperativeHandle(ref, () => ({
    setYear(next: string) {
      const prev = yearRef.current;
      yearRef.current = next;
      if (next.length !== prev.length) {
        // Format change (e.g. "2025" <-> "2024-2025") -- swap without per-digit flip.
        setChars(next.split(''));
        return;
      }
      for (let i = 0; i < next.length; i++) {
        if (next[i] !== prev[i]) {
          digitRefs.current.get(i)?.flipTo(next[i]);
        }
      }
    },
  }));

  return (
    <div className="flex items-center gap-1">
      {chars.map((char, i) =>
        /[0-9]/.test(char) ? (
          <SplitFlapDigit
            key={i}
            ref={(el) => {
              if (el) digitRefs.current.set(i, el);
            }}
            initial={char}
          />
        ) : (
          <span key={i} className="flex items-center justify-center text-[#D7E2EA]" style={{ width: 16, height: CARD_H, fontSize: 24 }}>
            {char}
          </span>
        ),
      )}
    </div>
  );
});
SplitFlapYear.displayName = 'SplitFlapYear';

export default SplitFlapYear;
