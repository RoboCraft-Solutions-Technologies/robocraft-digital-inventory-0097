'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { categories, products } from '../../data/catalogue';
import { filterProducts, formatPrice, publicAvailability } from '../../data/repository';
import type { CategoryId, Product } from '../../data/types';
import { ButtonLink } from '../ui/button';
import { AvailabilityBadge } from '../ui/states';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function CategoryView() {
  const params = useSearchParams();
  const initialType = params.get('type');
  const [category, setCategory] = useState<CategoryId | 'all'>(
    categories.some((c) => c.id === initialType) ? (initialType as CategoryId) : 'all'
  );
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('featured');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    const type = params.get('type');
    setCategory(categories.some((c) => c.id === type) ? (type as CategoryId) : 'all');
  }, [params]);

  const visible = useMemo(
    () => filterProducts({ category, inStockOnly, sort }),
    [category, inStockOnly, sort]
  );

  const compared = useMemo(
    () => compareIds.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length >= 3
          ? [...current.slice(1), id]
          : [...current, id]
    );
  };

  return (
    <>
      <section className="section-space bg-white">
        <div className="shell-text">
          <p className="text-caption mb-6 text-muted">THE COLLECTION</p>
          <h1 className="text-section">Find your next build.</h1>
          <p className="text-body mt-6 max-w-[620px] text-muted">
            Robotics kits, electronics, and precision components engineered to work together.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {(['all', ...categories.map((c) => c.id)] as Array<CategoryId | 'all'>).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={category === id}
                  onClick={() => setCategory(id)}
                  className={`min-h-10 rounded-full px-5 text-caption font-medium transition-colors duration-200 ${
                    category === id ? 'bg-ink text-white' : 'bg-surface text-ink hover:bg-line/50'
                  }`}
                >
                  {id === 'all' ? 'All products' : categories.find((c) => c.id === id)?.name}
                </button>
              ))}
            </div>

            <label className="ml-auto flex cursor-pointer items-center gap-2 text-caption text-muted">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) => setInStockOnly(event.target.checked)}
                className="h-4 w-4 accent-accent"
              />
              In stock only
            </label>

            <label className="flex items-center gap-2 text-caption text-muted">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="min-h-10 rounded-full bg-surface px-4 text-caption text-ink"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name: A–Z</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section aria-label="Product lineup">
        {visible.length === 0 ? (
          <div className="shell-text py-24 text-center">
            <h2 className="text-[32px] font-semibold tracking-[-0.02em]">No products match these filters.</h2>
            <p className="text-body mt-4 text-muted">Try clearing the stock filter or choosing another category.</p>
            <div className="mt-8">
              <button
                type="button"
                className="pill-button pill-primary"
                onClick={() => {
                  setCategory('all');
                  setInStockOnly(false);
                  setSort('featured');
                }}
              >
                Reset filters
              </button>
            </div>
          </div>
        ) : (
          visible.map((product, index) => {
            const availability = publicAvailability(
              product.variants[0].onHand,
              product.variants[0].reserved
            );
            const isComparing = compareIds.includes(product.id);
            return (
              <article
                key={product.id}
                className={`w-full ${index % 2 === 0 ? 'bg-white' : 'bg-surface'}`}
              >
                <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
                  <Link
                    href={`/products/${product.slug}`}
                    className="group relative block aspect-square w-full overflow-hidden"
                  >
                    <Image
                      src={product.gallery[0].src}
                      alt={product.gallery[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div>
                    <p className="text-caption mb-4 text-muted">
                      {categories.find((c) => c.id === product.category)?.name}
                    </p>
                    <h2 className="text-section">{product.name}</h2>
                    <p className="text-body mt-5 max-w-[520px] text-muted">{product.tagline}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <span className="text-[20px] font-medium tabular-nums">
                        From {formatPrice(product.startingPrice)}
                      </span>
                      <AvailabilityBadge availability={availability} />
                    </div>
                    <div className="mt-9 flex flex-wrap items-center gap-3">
                      <ButtonLink href={`/products/${product.slug}`} variant="dark">Story</ButtonLink>
                      <ButtonLink href={`/products/${product.slug}/buy`} variant="secondary">Buy</ButtonLink>
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        aria-pressed={isComparing}
                        className="min-h-11 rounded-full px-5 text-caption font-medium text-muted transition-colors duration-200 hover:bg-white hover:text-ink"
                      >
                        {isComparing ? '✓ Comparing' : '+ Compare'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </section>

      <section id="compare" className="section-space bg-black text-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-white/50">SIDE BY SIDE</p>
          <h2 className="text-section">Compare products.</h2>
          <p className="text-body mt-5 max-w-[560px] text-white/65">
            Select up to three products from the lineup above to compare their specifications.
          </p>

          {compared.length < 2 ? (
            <p className="mt-10 text-caption text-white/45">
              {compared.length === 0
                ? 'No products selected yet.'
                : 'Select one more product to see a side-by-side comparison.'}
            </p>
          ) : (
            <div className="mt-12 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="py-5 pr-8 text-caption font-normal text-white/50">Specification</th>
                    {compared.map((product) => (
                      <th key={product.id} className="py-5 pr-8 align-top text-[19px] font-semibold">
                        <Link href={`/products/${product.slug}`} className="hover:underline">
                          {product.name}
                        </Link>
                        <span className="mt-1 block text-caption font-normal text-white/55">
                          {formatPrice(product.startingPrice)}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compared[0].specs.map((spec, index) => (
                    <tr key={spec.label} className="border-b border-white/10">
                      <th scope="row" className="py-4 pr-8 text-caption font-normal text-white/50">
                        {spec.label}
                      </th>
                      {compared.map((product) => (
                        <td key={product.id} className="py-4 pr-8 text-[15px] text-white/85">
                          {product.specs[index]?.value ?? '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="py-4 pr-8 text-caption font-normal text-white/50">Variants</th>
                    {compared.map((product) => (
                      <td key={product.id} className="py-4 pr-8 text-[15px] text-white/85">
                        {product.variants.map((v) => v.name).join(' · ')}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
              {compared.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="text-link mt-8 text-caption"
                >
                  Clear selection
                </button>
              ) : null}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
