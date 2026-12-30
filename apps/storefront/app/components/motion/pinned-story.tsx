'use client';

import { useEffect, useRef } from 'react';
import { ButtonLink } from '../ui/button';

export interface StoryStep {
  label: string;
  title: string;
  body: string;
}

const LIGHT_TONES = ['bg-[#f5f5f7]', 'bg-[#ededf0]', 'bg-[#e5e5ea]'];
const DARK_TONES = ['bg-[#101012]', 'bg-[#17171a]', 'bg-[#1d1d1f]'];

export function PinnedStory({
  eyebrow,
  name,
  steps,
  ctaHref,
  ctaLabel,
  dark = false,
}: {
  eyebrow: string;
  name: string;
  steps: StoryStep[];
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
        const layerEls = gsap.utils.toArray<HTMLElement>('[data-story-image]');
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

        layerEls.forEach((layer, index) => {
          if (index === 0) {
            tl.set(layer, { opacity: 1 }, 0);
          } else {
            tl.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none' }, index - 0.35);
            tl.to(layerEls[index - 1], { opacity: 0, duration: 0.35, ease: 'none' }, index - 0.35);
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

  const tones = dark ? DARK_TONES : LIGHT_TONES;

  return (
    <section
      ref={root}
      aria-label={eyebrow}
      className={`relative min-h-dvh overflow-hidden ${dark ? 'bg-black text-white' : 'bg-white text-ink'}`}
    >
      <div className="mx-auto flex min-h-dvh max-w-[1440px] flex-col justify-between px-6 py-16 md:py-24">
        <p className={`text-caption font-medium ${dark ? 'text-white/55' : 'text-muted'}`}>{eyebrow}</p>

        <div className="relative my-8 flex flex-1 flex-col items-center justify-center gap-8 md:my-0 md:flex-row md:items-center md:justify-around md:gap-12">
          <div className="relative w-full max-w-[980px] md:w-1/2">
            {steps.map((step) => (
              <div
                key={step.label}
                data-story-step
                className="mb-8 md:mb-0"
              >
                <p className={`text-caption mb-3 ${dark ? 'text-white/55' : 'text-muted'}`}>{step.label}</p>
                <h2 className="text-section max-w-[820px]">{step.title}</h2>
                <p className={`text-body mt-4 max-w-[540px] ${dark ? 'text-white/70' : 'text-muted'}`}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div
            data-story-stage
            aria-hidden="true"
            className="relative aspect-[4/3] w-full max-w-[980px] overflow-hidden md:aspect-[16/9] md:w-1/2"
          >
            {steps.map((_, index) => (
              <div
                key={index}
                data-story-image
                className={`absolute inset-0 ${tones[index % tones.length]}`}
              />
            ))}
            <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 md:inset-x-12">
              <p
                className={`select-none text-center text-[18vw] font-semibold leading-none tracking-[-0.04em] md:text-[13vw] ${
                  dark ? 'text-white/[0.06]' : 'text-ink/[0.055]'
                }`}
              >
                {String(steps.length).padStart(2, '0')}
              </p>
            </div>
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
