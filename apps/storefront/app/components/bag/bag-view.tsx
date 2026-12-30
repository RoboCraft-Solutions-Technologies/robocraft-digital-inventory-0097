'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '../../data/repository';
import { useCart } from '../../providers/cart-provider';
import { ButtonLink } from '../ui/button';
import { AvailabilityBadge, EmptyState, QuantityStepper } from '../ui/states';

export function BagView() {
  const { resolvedItems, count, subtotal, setQuantity, remove } = useCart();

  if (resolvedItems.length === 0) {
    return (
      <EmptyState
        title="Your bag is empty."
        body="Explore robotics kits, electronics, and components to start your next build."
        actionHref="/category"
        actionLabel="Browse products"
      />
    );
  }

  return (
    <>
      <section className="section-space bg-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-muted">YOUR BAG</p>
          <h1 className="text-section">{count} {count === 1 ? 'item' : 'items'}</h1>

          <ul className="mt-14">
            {resolvedItems.map((item) => (
              <li
                key={`${item.productId}-${item.variantId}`}
                className="grid grid-cols-[96px_1fr] items-start gap-6 border-b border-line/60 py-8 md:grid-cols-[180px_1fr_auto] md:gap-10"
              >
                <Link
                  href={`/products/${item.product.slug}`}
                  className="relative aspect-square w-full overflow-hidden bg-surface"
                >
                  <Image
                    src={item.product.gallery[0].src}
                    alt={item.product.gallery[0].alt}
                    fill
                    sizes="(max-width: 768px) 96px, 180px"
                    className="object-cover"
                  />
                </Link>

                <div>
                  <p className="text-caption text-muted">{item.product.name}</p>
                  <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">
                    <Link href={`/products/${item.product.slug}`} className="hover:text-accent">
                      {item.variant.name}
                    </Link>
                  </h2>
                  <div className="mt-3">
                    <AvailabilityBadge availability={item.availability} />
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-8">
                    <QuantityStepper
                      value={item.quantity}
                      onChange={(next) => setQuantity(item.productId, item.variantId, next)}
                      max={10}
                      label={`quantity for ${item.product.name} ${item.variant.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => remove(item.productId, item.variantId)}
                      className="text-link text-caption"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="col-start-2 mt-4 text-right md:col-start-3 md:mt-0">
                  <p className="text-[19px] font-medium tabular-nums">{formatPrice(item.lineTotal)}</p>
                  <p className="text-caption text-muted">{formatPrice(item.variant.price)} each</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-col items-end gap-4">
            <div className="flex w-full max-w-[360px] items-baseline justify-between gap-6">
              <span className="text-body text-muted">Subtotal</span>
              <span className="text-[28px] font-semibold tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-caption text-muted">Delivery calculated at checkout.</p>
            <div className="mt-4 flex flex-wrap justify-end gap-3">
              <ButtonLink href="/category" variant="secondary">Continue shopping</ButtonLink>
              <ButtonLink href="/checkout" variant="primary">Continue to checkout</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
