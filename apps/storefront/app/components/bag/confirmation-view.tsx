'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { formatPrice } from '../../data/repository';
import { useAccount } from '../../providers/account-provider';
import { ButtonLink } from '../ui/button';
import { Reveal } from '../ui/reveal';
import { EmptyState } from '../ui/states';

export function ConfirmationView() {
  const params = useSearchParams();
  const orderId = params.get('order');
  const { getOrder, orders } = useAccount();
  const order = orderId ? getOrder(orderId) : orders[0];

  if (!order) {
    return (
      <EmptyState
        title="No order found."
        body="We couldn't find that order in this browser. Place an order to see your confirmation."
        actionHref="/category"
        actionLabel="Explore products"
      />
    );
  }

  return (
    <section className="section-space bg-white">
      <Reveal className="shell-text">
        <p className="text-caption mb-5 text-muted">ORDER CONFIRMED</p>
        <h1 className="text-section">Thank you{order.address.fullName ? `, ${order.address.fullName.split(' ')[0]}` : ''}.</h1>
        <p className="text-body mt-6 max-w-[620px] text-muted">
          Your mock order <strong className="text-ink">{order.id}</strong> is confirmed.
          Estimated delivery: <strong className="text-ink">{order.estimatedDelivery}</strong>.
        </p>

        <div className="mt-14 border-t border-line/60 pt-8">
          <h2 className="text-[20px] font-semibold tracking-[-0.015em]">Items</h2>
          <ul className="mt-4">
            {order.items.map((item) => (
              <li key={`${item.productId}-${item.variantId}`} className="flex justify-between gap-6 border-b border-line/50 py-4 text-[15px]">
                <span>
                  <Link href={`/products/${item.productSlug}`} className="font-medium hover:text-accent">
                    {item.productName}
                  </Link>
                  <span className="block text-caption text-muted">{item.variantName} · Qty {item.quantity}</span>
                </span>
                <span className="tabular-nums">{formatPrice(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between text-[20px] font-semibold">
            <span>Total paid (mock)</span>
            <span className="tabular-nums">{formatPrice(order.total)}</span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={`/account/orders/${order.id}`} variant="primary">Track your order</ButtonLink>
          <ButtonLink href="/account" variant="secondary">Your account</ButtonLink>
          <ButtonLink href="/category" variant="secondary">Keep exploring</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
