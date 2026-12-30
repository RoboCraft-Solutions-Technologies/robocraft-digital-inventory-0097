'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '../../data/repository';
import { useAccount } from '../../providers/account-provider';
import { Button, ButtonLink } from '../ui/button';
import { Reveal } from '../ui/reveal';
import { EmptyState } from '../ui/states';

export function AccountView() {
  const { user, orders, signOut } = useAccount();

  if (!user) {
    return (
      <EmptyState
        title="Sign in to your account."
        body="Use any email address to see your mock orders and track deliveries in this browser."
        actionHref="/signin?next=/account"
        actionLabel="Sign in"
      />
    );
  }

  return (
    <>
      <section className="section-space bg-white">
        <Reveal className="shell-text">
          <p className="text-caption mb-5 text-muted">YOUR ACCOUNT</p>
          <h1 className="text-section">Hello, {user.name}.</h1>
          <p className="text-body mt-5 text-muted">{user.email}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/category" variant="primary">Browse products</ButtonLink>
            <ButtonLink href="/bag" variant="secondary">View bag</ButtonLink>
            <Button variant="secondary" onClick={signOut}>Sign out</Button>
          </div>
        </Reveal>
      </section>

      <section className="section-space bg-black text-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-white/50">ORDER HISTORY</p>
          <h2 className="text-section">Your orders.</h2>

          {orders.length === 0 ? (
            <div className="mt-12">
              <p className="text-body text-white/65">You haven&apos;t placed any orders yet.</p>
              <div className="mt-8">
                <ButtonLink href="/category" variant="light">Start exploring</ButtonLink>
              </div>
            </div>
          ) : (
            <ul className="mt-12">
              {orders.map((order) => (
                <li key={order.id} className="border-t border-white/15 py-8">
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <div>
                      <p className="text-caption text-white/50">{order.id}</p>
                      <p className="mt-2 text-[22px] font-semibold tracking-[-0.015em]">
                        {order.status}
                      </p>
                      <p className="text-caption mt-2 text-white/55">
                        Estimated delivery: {order.estimatedDelivery}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[20px] font-medium tabular-nums">{formatPrice(order.total)}</p>
                      <Link
                        href={`/account/orders/${order.id}`}
                        className="text-link mt-2 inline-block text-caption"
                      >
                        Track order →
                      </Link>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4">
                    {order.items.map((item) => (
                      <div key={`${item.productId}-${item.variantId}`} className="flex items-center gap-3">
                        <div className="relative h-14 w-14 overflow-hidden bg-white/10">
                          <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
                        </div>
                        <div>
                          <p className="text-[14px] text-white/85">{item.productName}</p>
                          <p className="text-caption text-white/45">{item.variantName} · Qty {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="shell-text">
          <p className="text-caption mb-5 text-muted">HELPFUL LINKS</p>
          <h2 className="text-[32px] font-semibold tracking-[-0.02em]">Need a hand?</h2>
          <div className="mt-8 flex flex-wrap gap-6 text-[15px]">
            <Link href="/support" className="text-link">Support &amp; FAQ</Link>
            <Link href="/support#shipping" className="text-link">Shipping &amp; returns</Link>
            <Link href="/support#contact" className="text-link">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
