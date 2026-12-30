'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ButtonLink } from '../ui/button';

export interface StoryStep {
  label: string;
  title: string;
  body: string;
}

export function PinnedStory({
  eyebrow,
  name,
  steps,
  images,
  ctaHref,
  ctaLabel,
  dark = false,
}: {
  eyebrow: string;
  name: string;
  steps: StoryStep[];
  images: string[];
  ctaHref: string;
  ctaLabel: string;
  dark?: boolean;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;
    const element = root.current;
    if (!element) return;

    let disposed = false;
    let ctx: { revert: () => void } | null = null;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const stepEls = gsap.utils.toArray<HTMLElement>('[data-story-step]');
        const imageEls = gsap.utils.toArray<HTMLElement>('[data-story-image]');
        const stage = element.querySelector<HTMLElement>('[data-story-stage]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: 'top top',
            end: `+=${Math.max(160, steps.length * 90)}%`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        if (stage) {
          tl.fromTo(
            stage,
            { scale: 0.88, rotation: -5, opacity: 0.8 },
            { scale: 1.02, rotation: 0, opacity: 1, ease: 'none', duration: steps.length },
            0
          );
        }

        imageEls.forEach((img, index) => {
          if (index === 0) {
            tl.set(img, { opacity: 1 }, 0);
          } else {
            tl.fromTo(img, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none' }, index - 0.35);
            tl.to(imageEls[index - 1], { opacity: 0, duration: 0.35, ease: 'none' }, index - 0.35);
          }
        });

        stepEls.forEach((step, index) => {
          if (index === 0) {
            tl.fromTo(step, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: 'none' }, 0);
          } else {
            tl.fromTo(step, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, index);
            tl.to(stepEls[index - 1], { opacity: 0, y: -24, duration: 0.4, ease: 'none' }, index - 0.2);
          }
        });
      }, element);
    });

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [steps.length]);

  return (
    <section
      ref={root}
      aria-labelledby={`story-${eyebrow}`}
      className={`relative min-h-dvh overflow-hidden ${dark ? 'bg-black text-white' : 'bg-white text-ink'}`}
    >
      <div className="mx-auto flex min-h-dvh max-w-[1440px] flex-col justify-between px-6 py-16 md:py-24">
        <p className={`text-caption font-medium ${dark ? 'text-white/55' : 'text-muted'}`}>{eyebrow}</p>

        <div className="relative my-8 flex flex-1 flex-col items-center justify-center md:my-0">
          <div data-story-stage className="relative aspect-[4/3] w-full max-w-[980px] md:aspect-[16/9]">
            {images.map((src, index) => (
              <div key={src} data-story-image className="absolute inset-0">
                <Image
                  src={src}
                  alt={`${name} — view ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 980px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>

          <div className="relative mt-8 w-full max-w-[980px] md:absolute md:inset-x-0 md:top-6 md:mt-0">
            {steps.map((step, index) => (
              <div
                key={step.label}
                data-story-step
                className="mb-8 md:absolute md:inset-x-0 md:mb-0"
              >
                <p className={`text-caption mb-3 ${dark ? 'text-white/55' : 'text-muted'}`}>{step.label}</p>
                <h2 className="text-section max-w-[820px]">{step.title}</h2>
                <p className={`text-body mt-4 max-w-[540px] ${dark ? 'text-white/70' : 'text-muted'}`}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className={`text-caption ${dark ? 'text-white/55' : 'text-muted'}`}>{name}</span>
          <ButtonLink href={ctaHref} variant={dark ? 'light' : 'dark'}>{ctaLabel}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
