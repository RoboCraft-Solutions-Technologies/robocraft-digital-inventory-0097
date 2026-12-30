'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

export function ParallaxImage({
  src,
  alt,
  className = '',
  sizes = '100vw',
  priority = false,
  strength = 12,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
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
          element.querySelector('img'),
          { yPercent: -strength / 2, scale: 1 + strength / 200 },
          {
            yPercent: strength / 2,
            scale: 1 + strength / 200,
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
    <div ref={wrapper} className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
