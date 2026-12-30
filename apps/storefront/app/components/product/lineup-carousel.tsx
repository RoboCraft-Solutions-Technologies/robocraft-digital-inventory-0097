'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { formatPrice } from '../../data/repository';
import type { Product } from '../../data/types';

export function LineupCarousel({ items, dark = false }: { items: Product[]; dark?: boolean }) {
  const row = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const el = row.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.min(el.clientWidth * 0.85, 900), behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="lineup-title"
      className={`section-space ${dark ? 'bg-black text-white' : 'bg-white text-ink'}`}
    >
      <div className="shell-text mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className={`text-caption mb-4 ${dark ? 'text-white/50' : 'text-muted'}`}>THE LINEUP</p>
          <h2 id="lineup-title" className="text-section">Everything fits together.</h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous products"
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 ${
              dark ? 'bg-white/10 hover:bg-white/20' : 'bg-surface hover:bg-line/60'
            }`}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next products"
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 ${
              dark ? 'bg-white/10 hover:bg-white/20' : 'bg-surface hover:bg-line/60'
            }`}
          >
            →
          </button>
        </div>
      </div>

      <div ref={row} className="snap-row gap-3 px-6 md:px-[6vw]">
        {items.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group w-[82vw] shrink-0 snap-start sm:w-[58vw] md:w-[44vw] lg:w-[34vw]"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-surface">
              <Image
                src={product.gallery[0].src}
                alt={product.gallery[0].alt}
                fill
                sizes="(max-width: 640px) 82vw, (max-width: 1024px) 44vw, 34vw"
                className="object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-5">
              <div>
                <p className={`text-caption ${dark ? 'text-white/55' : 'text-muted'}`}>{product.tagline}</p>
                <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">{product.name}</h3>
              </div>
              <span className="shrink-0 text-[15px] font-medium tabular-nums">
                {formatPrice(product.startingPrice)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
