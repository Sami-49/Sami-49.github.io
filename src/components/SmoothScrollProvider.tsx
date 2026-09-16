import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SmoothScrollProviderProps {
  children: ReactNode;
}

const SmoothScrollProvider = ({ children }: SmoothScrollProviderProps) => {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Read/write native window.scrollY rather than Lenis's internal value: Lenis
    // writes to window.scrollY on every raf tick in its default (non-virtual) mode,
    // so this stays in sync with Lenis-smoothed scrolling AND with any scroll that
    // bypasses Lenis entirely (keyboard paging, anchor-link jumps, Find-in-page).
    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length && typeof value === 'number') {
          lenis.scrollTo(value, { immediate: true });
        }
        return window.scrollY;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });

    ScrollTrigger.defaults({ scroller: document.documentElement });

    lenis.on('scroll', ScrollTrigger.update);
    window.addEventListener('scroll', ScrollTrigger.update, { passive: true });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener('refresh', onRefresh);
    ScrollTrigger.refresh();

    // Route in-page anchor links (nav) through Lenis so they scroll smoothly
    // instead of jumping natively.
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest('a[href^="#"]');
      const href = anchor?.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      ScrollTrigger.removeEventListener('refresh', onRefresh);
      window.removeEventListener('scroll', ScrollTrigger.update);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.defaults({ scroller: window });
    };
  }, [reducedMotion]);

  return <>{children}</>;
};

export default SmoothScrollProvider;
