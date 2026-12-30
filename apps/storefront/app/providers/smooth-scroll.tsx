'use client';

import { useEffect } from 'react';

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let disposed = false;
    let rafId = 0;
    let lenis: import('lenis').default | null = null;

    import('lenis').then(({ default: Lenis }) => {
      if (disposed) return;
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      const frame = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(frame);
      };
      rafId = requestAnimationFrame(frame);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return null;
}
