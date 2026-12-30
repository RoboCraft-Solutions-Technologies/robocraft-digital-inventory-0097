'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { categories } from '../../data/catalogue';
import { filterProducts, formatPrice } from '../../data/repository';
import type { CategoryId } from '../../data/types';
import { ButtonLink } from '../ui/button';
import { Accordion } from '../ui/states';

export function SearchView() {
  const router = useRouter();
  const params = useSearchParams();
  const initialQuery = params.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryId | 'all'>('all');

  const results = useMemo(
    () => filterProducts({ query, category }),
    [query, category]
  );

  const updateQuery = (value: string) => {
    setQuery(value);
    const url = value.trim() ? `/search?q=${encodeURIComponent(value)}` : '/search';
    router.replace(url, { scroll: false });
  };

  return (
    <>
      <section className="section-space bg-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-muted">SEARCH</p>
          <h1 className="text-section">What are you looking for?</h1>
          <div className="mt-12 flex items-center gap-6">
            <label htmlFor="search-page-input" className="sr-only">Search products</label>
            <input
              id="search-page-input"
              type="search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Try “rover”, “servo”, “sensor”, “board”"
              className="field text-[22px] font-medium md:text-[32px]"
              autoComplete="off"
            />
          </div>

          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter search by category">
            {(['all', ...categories.map((c) => c.id)] as Array<CategoryId | 'all'>).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                onClick={() => setCategory(id)}
                className={`min-h-10 rounded-full px-5 text-caption font-medium transition-colors duration-200 ${
                  category === id ? 'bg-ink text-white' : 'bg-surface text-ink hover:bg-line/60'
                }`}
              >
                {id === 'all' ? 'All' : categories.find((c) => c.id === id)?.name}
              </button>
            ))}
          </div>

          <p className="text-caption mt-10 text-muted">
            {query.trim() || category !== 'all'
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
              : 'All products'}
          </p>
        </div>
      </section>

      {results.length === 0 ? (
        <section className="bg-surface py-24">
          <div className="shell-text text-center">
            <h2 className="text-[36px] font-semibold tracking-[-0.02em]">No matches found.</h2>
            <p className="text-body mx-auto mt-5 max-w-[520px] text-muted">
              Try a different keyword or clear your filters to see the full lineup.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                className="pill-button pill-primary"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  router.replace('/search', { scroll: false });
                }}
              >
                Clear search
              </button>
              <ButtonLink href="/category" variant="secondary">Browse all products</ButtonLink>
            </div>
          </div>
        </section>
      ) : (
        <section aria-label="Search results">
          {results.map((product, index) => (
            <article key={product.id} className={`w-full ${index % 2 === 0 ? 'bg-surface' : 'bg-white'}`}>
              <Link
                href={`/products/${product.slug}`}
                className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-12 md:grid-cols-[240px_1fr_auto] md:gap-14 md:py-16"
              >
                <div className="relative aspect-square w-full max-w-[240px] overflow-hidden">
                  <Image
                    src={product.gallery[0].src}
                    alt={product.gallery[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-caption text-muted">{product.category.replace('-', ' ')}</p>
                  <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.02em] md:text-[44px]">
                    {product.name}
                  </h2>
                  <p className="text-body mt-3 max-w-[560px] text-muted">{product.tagline}</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-[18px] font-medium tabular-nums">{formatPrice(product.startingPrice)}</p>
                  <span className="text-link mt-2 inline-block text-caption">View product →</span>
                </div>
              </Link>
            </article>
          ))}
        </section>
      )}

      <section className="section-space bg-black text-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-white/50">POPULAR QUESTIONS</p>
          <h2 className="text-[36px] font-semibold tracking-[-0.02em]">Need guidance?</h2>
          <div className="mt-8 text-white">
            <Accordion
              items={[
                { question: 'Where do I start?', answer: 'Circuit Lab Starter teaches the basics of breadboards and sensors. X1 Explorer is the flagship build for anyone ready to assemble a complete rover.' },
                { question: 'Are parts compatible across kits?', answer: 'Yes. All RoboCraft products share a 20 mm mounting grid and standard 3-pin PWM connectors.' },
                { question: 'How does shipping work?', answer: 'Standard delivery is 4–6 business days and express is 1–2 business days. This storefront uses mock checkout.' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
