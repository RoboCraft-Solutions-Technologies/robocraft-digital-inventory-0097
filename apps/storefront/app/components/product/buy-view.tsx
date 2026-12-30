'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { formatPrice, publicAvailability } from '../../data/repository';
import type { Product } from '../../data/types';
import { useCart } from '../../providers/cart-provider';
import { Button, ButtonLink } from '../ui/button';
import { AvailabilityBadge, QuantityStepper } from '../ui/states';

export function BuyView({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const availability = publicAvailability(variant.onHand, variant.reserved);

  const handleAdd = () => {
    if (!availability.availableToSell) return;
    add(product.id, variant.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <>
      <section className="bg-white pt-10 md:pt-16">
        <div className="mx-auto max-w-[1440px] px-6">
          <p className="text-caption mb-8 text-muted">
            <Link href="/category" className="hover:text-ink">Store</Link> /{' '}
            <Link href={`/products/${product.slug}`} className="hover:text-ink">{product.name}</Link> / Buy
          </p>

          <div className="grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
            <div className="md:sticky md:top-20 md:self-start">
              <div className="relative aspect-square w-full overflow-hidden bg-surface">
                <Image
                  src={product.gallery[activeImage].src}
                  alt={product.gallery[activeImage].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex gap-3">
                {product.gallery.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={activeImage === index}
                    className={`relative aspect-square w-20 overflow-hidden bg-surface transition-opacity duration-200 ${
                      activeImage === index ? 'opacity-100' : 'opacity-55 hover:opacity-80'
                    }`}
                  >
                    <Image src={image.src} alt="" fill sizes="80px" priority={index === 0} className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="pb-12">
              <p className="text-caption mb-4 text-muted">{product.name}</p>
              <h1 className="text-section">{product.tagline}</h1>
              <p className="text-body mt-6 text-muted">{product.description}</p>

              <div className="mt-8 flex flex-wrap items-baseline gap-5">
                <span className="text-[32px] font-semibold tracking-[-0.02em] tabular-nums">
                  {formatPrice(variant.price)}
                </span>
                <AvailabilityBadge availability={availability} />
              </div>

              <div className="mt-12">
                <p className="text-caption mb-4 font-medium text-ink">
                  Finish: <span className="text-muted">{variant.name}</span>
                </p>
                <div className="flex flex-wrap gap-4" role="radiogroup" aria-label="Choose variant">
                  {product.variants.map((option) => {
                    const selected = option.id === variant.id;
                    const optionAvailability = publicAvailability(option.onHand, option.reserved);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={`${option.name}, ${formatPrice(option.price)}, ${optionAvailability.displayLabel}`}
                        onClick={() => {
                          setVariantId(option.id);
                          setQuantity(1);
                        }}
                        disabled={!optionAvailability.availableToSell}
                        className={`flex items-center gap-3 rounded-full py-2 pl-2 pr-5 text-caption transition-all duration-200 ${
                          selected ? 'bg-ink text-white' : 'bg-surface text-ink hover:bg-line/60'
                        } disabled:opacity-40 disabled:cursor-not-allowed`}
                      >
                        <span
                          className="h-6 w-6 rounded-full border border-black/10"
                          style={{ backgroundColor: option.swatch }}
                          aria-hidden="true"
                        />
                        {option.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-8">
                <QuantityStepper
                  value={quantity}
                  onChange={setQuantity}
                  max={Math.min(10, Math.max(1, variant.onHand - variant.reserved))}
                  label="quantity"
                />
                <span className="text-caption text-muted">
                  {availability.showExactCount ? availability.displayLabel : 'Ships in 4–6 business days'}
                </span>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Button variant="primary" onClick={handleAdd} disabled={!availability.availableToSell}>
                  {added ? 'Added to bag ✓' : availability.availableToSell ? 'Add to bag' : 'Out of stock'}
                </Button>
                {availability.availableToSell ? (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      add(product.id, variant.id, quantity);
                      router.push('/checkout');
                    }}
                  >
                    Buy now
                  </Button>
                ) : (
                  <ButtonLink href={`/products/${product.slug}`} variant="secondary">
                    See story
                  </ButtonLink>
                )}
              </div>

              <div className="mt-14 border-t border-line/70 pt-8">
                <h2 className="text-caption font-semibold">In the box</h2>
                <ul className="mt-4 space-y-2 text-[15px] text-muted">
                  {product.inTheBox.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link href={`/products/${product.slug}`} className="text-link mt-8 inline-block text-caption">
                  Explore the full story →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky bottom-0 z-30 flex items-center justify-between gap-4 bg-black/95 px-6 py-4 text-white backdrop-blur-xl md:hidden">
        <div>
          <p className="text-caption text-white/55">{variant.name}</p>
          <p className="text-[17px] font-semibold tabular-nums">{formatPrice(variant.price * quantity)}</p>
        </div>
        <Button variant="light" onClick={handleAdd} disabled={!availability.availableToSell}>
          {availability.availableToSell ? 'Add to bag' : 'Sold out'}
        </Button>
      </div>
    </>
  );
}
