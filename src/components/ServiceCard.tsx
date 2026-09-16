import { forwardRef, type CSSProperties, type MouseEvent } from 'react';
import type { Service } from '../data/services';
import { FullStackVisual, LearningVisual, DataAiVisual, CloudVisual, DashboardVisual } from './ServiceVisuals';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ServiceCardProps {
  service: Service;
  wide?: boolean;
}

const VISUALS = [FullStackVisual, LearningVisual, DataAiVisual, CloudVisual, DashboardVisual];

// Internal glow that sits behind each card's illustration specifically (not behind the text
// column) -- just enough to help the illustration read, never enough to look neon.
// 01 violet/cyan -- 02 blue/violet -- 03 cyan -- 04 blue -- 05 violet/magenta.
const VISUAL_HALOS = [
  (a: string) => `radial-gradient(60% 60% at 60% 35%, ${a}3D, transparent 70%), radial-gradient(50% 50% at 30% 70%, #6FD8FF29, transparent 70%)`,
  (a: string) => `radial-gradient(60% 60% at 55% 40%, ${a}38, transparent 70%), radial-gradient(45% 55% at 25% 70%, #8B7CFF24, transparent 70%)`,
  (a: string) => `radial-gradient(65% 65% at 55% 45%, ${a}38, transparent 70%)`,
  (a: string) => `radial-gradient(60% 60% at 50% 30%, ${a}38, transparent 70%)`,
  (a: string) => `radial-gradient(55% 70% at 25% 40%, ${a}2E, transparent 70%), radial-gradient(45% 60% at 80% 55%, #E94CFF26, transparent 70%)`,
];

const ServiceCard = forwardRef<HTMLDivElement, ServiceCardProps>(({ service, wide = false }, ref) => {
  const { icon: Icon, accentColor, accentSecondary, number } = service;
  const reducedMotion = usePrefersReducedMotion();
  const index = Number(number) - 1;
  const Visual = VISUALS[index] ?? FullStackVisual;
  const visualHalo = (VISUALS.length === VISUAL_HALOS.length ? VISUAL_HALOS[index] : VISUAL_HALOS[0])(accentColor);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const visualWidthClass = wide ? 'w-[58%] sm:w-[62%]' : 'w-[42%] sm:w-[46%]';
  const textMaxWidthClass = wide ? 'max-w-[42%] sm:max-w-[38%]' : 'max-w-[58%] sm:max-w-[54%]';

  const overlayGradient = `linear-gradient(90deg, #080D18 0%, rgba(8,13,24,0.9) 20%, rgba(8,13,24,0.5) 52%, rgba(8,13,24,0.08) 100%)`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`service-card group ${wide ? 'min-h-[260px] sm:min-h-[300px]' : ''}`}
      style={{ '--accent': accentColor } as CSSProperties}
    >
      <div
        className="service-card-glow"
        aria-hidden="true"
        style={{ background: `radial-gradient(320px circle at 15% 10%, ${accentColor}14, transparent 60%)` }}
      />
      <div className="service-card-highlight" aria-hidden="true" />

      <div className={`pointer-events-none absolute inset-y-0 right-0 z-0 overflow-hidden ${visualWidthClass}`} aria-hidden="true">
        <span className="service-number absolute right-4 top-3 select-none sm:right-5 sm:top-4">{number}</span>
        <div className="absolute inset-0" style={{ background: visualHalo }} />
        <Visual accent={accentColor} accentSecondary={accentSecondary} reducedMotion={reducedMotion} />
        <div className="absolute inset-0" style={{ background: overlayGradient }} />
      </div>

      <div className={`relative z-10 flex h-full flex-col gap-4 p-6 sm:p-7 ${textMaxWidthClass}`}>
        <div
          className="service-icon-box"
          style={{ background: `${accentColor}14`, border: `1px solid ${accentColor}59`, boxShadow: `0 0 18px ${accentColor}26` }}
        >
          <Icon className="h-5 w-5" style={{ color: accentColor }} strokeWidth={1.75} />
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold uppercase leading-tight text-white" style={{ fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)' }}>
            {service.name}
          </h3>
          <p
            className="font-light leading-relaxed"
            style={{ fontSize: 'clamp(0.85rem, 1vw, 0.95rem)', color: 'rgba(255,255,255,0.68)' }}
          >
            {service.description}
          </p>
        </div>

        <span
          className="service-underline mt-auto"
          aria-hidden="true"
          style={{ backgroundImage: `linear-gradient(90deg, ${accentColor}, ${accentSecondary ?? '#6FD8FF'})` }}
        />
      </div>
    </div>
  );
});

ServiceCard.displayName = 'ServiceCard';

export default ServiceCard;
