import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PortraitFXProps {
  children: ReactNode;
  className?: string;
}

interface Particle {
  top: string;
  left: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

const particles: Particle[] = [
  { top: '2%', left: '10%', size: 6, color: '#B98CFF', duration: 3.2, delay: 0 },
  { top: '8%', left: '90%', size: 5, color: '#6FD8FF', duration: 2.6, delay: 0.4 },
  { top: '92%', left: '6%', size: 5, color: '#6FD8FF', duration: 3.6, delay: 0.8 },
  { top: '96%', left: '86%', size: 6, color: '#B98CFF', duration: 2.8, delay: 1.2 },
  { top: '44%', left: '-4%', size: 4, color: '#B98CFF', duration: 3, delay: 0.6 },
  { top: '50%', left: '102%', size: 4, color: '#6FD8FF', duration: 3.4, delay: 1 },
  { top: '18%', left: '-2%', size: 4, color: '#6FD8FF', duration: 2.4, delay: 1.6 },
  { top: '80%', left: '100%', size: 4, color: '#B98CFF', duration: 2.9, delay: 0.2 },
  { top: '-2%', left: '45%', size: 4, color: '#6FD8FF', duration: 3.1, delay: 1.8 },
  { top: '100%', left: '55%', size: 4, color: '#B98CFF', duration: 2.7, delay: 0.9 },
  { top: '30%', left: '96%', size: 3, color: '#B98CFF', duration: 3.3, delay: 1.4 },
  { top: '65%', left: '-6%', size: 3, color: '#6FD8FF', duration: 2.5, delay: 0.3 },
];

const PortraitFX = ({ children, className = '' }: PortraitFXProps) => {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-45%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(185,140,255,0.55), transparent 60%), radial-gradient(circle at 68% 72%, rgba(111,216,255,0.5), transparent 60%)',
        }}
        animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-20%] rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(185,140,255,0.35), transparent 70%)',
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-13%] rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, #B98CFF, #6FD8FF, transparent 45%, transparent 55%, #B98CFF)',
          WebkitMaskImage: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
          maskImage: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
          opacity: 0.75,
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-7%] rounded-full"
        style={{
          background: 'conic-gradient(from 180deg, #6FD8FF, transparent 30%, transparent 70%, #6FD8FF)',
          WebkitMaskImage: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
          maskImage: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
          opacity: 0.6,
        }}
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
      />

      <motion.svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-24%] h-[148%] w-[148%]"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 46, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="48" fill="none" stroke="#B98CFF" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.6" />
      </motion.svg>

      <motion.svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-18%] h-[136%] w-[136%]"
        viewBox="0 0 100 100"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 34, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="46" fill="none" stroke="#6FD8FF" strokeWidth="0.4" strokeDasharray="0.5 4" opacity="0.5" />
      </motion.svg>

      <motion.svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-30%] h-[160%] w-[160%]"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="49" fill="none" stroke="#B98CFF" strokeWidth="0.25" strokeDasharray="0.5 8" opacity="0.35" />
      </motion.svg>

      {particles.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
          animate={{ y: [0, -14, 0], opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }}
          transition={{ repeat: Infinity, duration: p.duration, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative">{children}</div>
    </div>
  );
};

export default PortraitFX;
