'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '../../data/repository';
import type { Order } from '../../data/types';
import { useAccount } from '../../providers/account-provider';
import { ButtonLink } from '../ui/button';
import { Reveal } from '../ui/reveal';
import { EmptyState } from '../ui/states';

const STAGES: Order['status'][] = ['Confirmed', 'Packing', 'Shipped', 'Out for delivery', 'Delivered'];

function stageIndex(order: Order): number {
  const hoursElapsed = (Date.now() - new Date(order.createdAt).getTime()) / 3_600_000;
  if (hoursElapsed > 72) return 4;
  if (hoursElapsed > 36) return 3;
  if (hoursElapsed > 12) return 2;
  if (hoursElapsed > 2) return 1;
  return 0;
}

export function OrderTrackingView({ id }: { id: string }) {
  const { getOrder, orders } = useAccount();
  const order = getOrder(id);

  if (!order) {
    return (
      <EmptyState
        title="Order not found."
        body="We couldn't find this order in this browser. Your orders are stored locally on this device."
        actionHref="/account"
        actionLabel="Go to your account"
      />
    );
  }

  const current = stageIndex(order);

  return (
    <>
      <section className="section-space bg-white">
        <Reveal className="shell-text">
          <p className="text-caption mb-5 text-muted">ORDER TRACKING</p>
          <h1 className="text-section">Order {order.id}.</h1>
          <p className="text-body mt-6 max-w-[620px] text-muted">
            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}.
            Estimated delivery: <strong className="text-ink">{order.estimatedDelivery}</strong>.
          </p>

          <div className="mt-16">
            <p className="text-caption mb-8 text-muted">CURRENT STATUS: {STAGES[current].toUpperCase()}</p>
            <ol className="space-y-0">
              {STAGES.map((stage, index) => (
                <li key={stage} className="flex gap-6 border-b border-line/60 py-5">
                  <span
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-caption ${
                      index <= current ? 'bg-ink text-white' : 'bg-surface text-muted'
                    }`}
                    aria-hidden="true"
                  >
                    {index < current ? '✓' : index + 1}
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 flex-1">
                    <span className={`text-[19px] font-medium ${index <= current ? 'text-ink' : 'text-muted'}`}>
                      {stage}
                    </span>
                    <span className="text-caption text-muted">
                      {index < current ? 'Completed' : index === current ? 'In progress' : 'Upcoming'}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <section className="section-space bg-black text-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-white/50">ORDER DETAILS</p>
          <h2 className="text-[36px] font-semibold tracking-[-0.02em]">What&apos;s on its way.</h2>

          <ul className="mt-10">
            {order.items.map((item) => (
              <li key={`${item.productId}-${item.variantId}`} className="flex items-center gap-6 border-t border-white/15 py-6">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-white/10">
                  <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/products/${item.productSlug}`} className="text-[19px] font-semibold hover:underline">
                    {item.productName}
                  </Link>
                  <p className="text-caption mt-1 text-white/55">{item.variantName} · Qty {item.quantity}</p>
                </div>
                <span className="text-[16px] font-medium tabular-nums">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-10 space-y-3 border-t border-white/15 pt-8 text-[15px]">
            <div className="flex justify-between text-white/65"><dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
            <div className="flex justify-between text-white/65"><dt>Delivery ({order.deliveryMethod})</dt><dd>{order.deliveryFee === 0 ? 'Free' : formatPrice(order.deliveryFee)}</dd></div>
            <div className="flex justify-between text-[20px] font-semibold text-white"><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
            <div className="flex justify-between text-white/55"><dt>Mock payment</dt><dd>Card ending {order.paymentLast4}</dd></div>
          </dl>

          <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="text-caption font-semibold text-white">Delivery address</h3>
              <p className="text-[15px] mt-3 text-white/65">
                {order.address.fullName}<br />
                {order.address.line1}<br />
                {order.address.line2 ? <>{order.address.line2}<br /></> : null}
                {order.address.city}, {order.address.state} {order.address.postalCode}<br />
                {order.address.email}
              </p>
            </div>
            <div>
              <h3 className="text-caption font-semibold text-white">Need help?</h3>
              <p className="text-[15px] mt-3 text-white/65">
                Questions about this mock order? Our support page has answers and a contact form.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href="/support#contact" variant="light">Contact support</ButtonLink>
                <ButtonLink href="/account" variant="outline-light">All orders</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {orders.length > 1 ? (
        <section className="section-space bg-white">
          <div className="shell-text">
            <p className="text-caption mb-5 text-muted">OTHER ORDERS</p>
            <div className="flex flex-wrap gap-3">
              {orders.filter((item) => item.id !== order.id).map((item) => (
                <ButtonLink key={item.id} href={`/account/orders/${item.id}`} variant="secondary">
                  {item.id}
                </ButtonLink>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
