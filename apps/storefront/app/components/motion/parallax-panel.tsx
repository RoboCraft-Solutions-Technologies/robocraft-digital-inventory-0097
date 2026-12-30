'use client';

import { useEffect, useRef } from 'react';

export function ParallaxPanel({
  className = '',
  tone = 'bg-white/[0.05]',
  strength = 14,
}: {
  className?: string;
  tone?: string;
  strength?: number;
}) {
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = wrapper.current;
    if (!element) return;
    let disposed = false;
    let ctx: { revert: () => void } | null = null;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          element.querySelector('[data-parallax-layer]'),
          { yPercent: -strength },
          {
            yPercent: strength,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }, element);
    });

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [strength]);

  return (
    <div ref={wrapper} aria-hidden="true" className={`relative overflow-hidden ${className}`}>
      <div
        data-parallax-layer
        className={`absolute inset-x-0 -top-1/4 h-[150%] ${tone}`}
      />
    </div>
  );
}
