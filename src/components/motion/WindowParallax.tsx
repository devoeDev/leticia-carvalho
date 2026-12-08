'use client';

import { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WindowParallaxProps {
  children: ReactNode;
  className?: string;
  /** Deslocamento interno em % (-8 a +8 no desktop; reduzido automaticamente no mobile) */
  rangePercent?: number;
}

export function WindowParallax({
  children,
  className = '',
  rangePercent = 8,
}: WindowParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth < 768;
    const effectiveRange = isMobile ? Math.min(rangePercent, 3.5) : rangePercent;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: -effectiveRange, scale: 1.12 },
        {
          yPercent: effectiveRange,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [rangePercent]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div ref={innerRef} className="w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
