'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { filterProducts, formatPrice } from '../../data/repository';

const EASE = [0.25, 0.1, 0.25, 1] as const;

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();
  const results = filterProducts({ query });

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search RoboCraft"
          className="fixed inset-0 z-[80] overflow-y-auto bg-white"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: reduced ? 0.01 : 0.35, ease: EASE }}
        >
          <div className="mx-auto max-w-[980px] px-6 py-8">
            <div className="flex items-center gap-6">
              <label htmlFor="site-search" className="sr-only">Search products</label>
              <input
                id="site-search"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search kits, electronics, components"
                className="field text-[24px] font-medium md:text-[32px]"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-full px-4 py-2 text-caption text-muted hover:bg-surface hover:text-ink"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-10">
              <p className="text-caption mb-4 text-muted">
                {query.trim() ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Popular right now'}
              </p>

              {results.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="text-[28px] font-semibold tracking-[-0.02em]">No matches for “{query}”.</p>
                  <p className="text-body mt-3 text-muted">Try a product name, category, or component.</p>
                  <Link href="/category" onClick={onClose} className="text-link mt-6 inline-block">
                    Browse all products →
                  </Link>
                </div>
              ) : (
                <ul>
                  {(query.trim() ? results : results.slice(0, 4)).map((product) => (
                    <li key={product.id} className="border-t border-line/70">
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-6 py-5 transition-opacity duration-200 hover:opacity-70"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-surface">
                          <Image
                            src={product.gallery[0].src}
                            alt=""
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-caption text-muted">{product.category.replace('-', ' ')}</p>
                          <p className="text-[20px] font-semibold tracking-[-0.015em]">{product.name}</p>
                          <p className="text-caption text-muted">{product.tagline}</p>
                        </div>
                        <span className="text-[15px] font-medium tabular-nums">
                          {formatPrice(product.startingPrice)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
