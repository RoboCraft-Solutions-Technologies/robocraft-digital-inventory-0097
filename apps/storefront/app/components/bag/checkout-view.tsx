'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { formatPrice } from '../../data/repository';
import type { DeliveryMethod, ShippingAddress } from '../../data/types';
import { useAccount } from '../../providers/account-provider';
import { useCart } from '../../providers/cart-provider';
import { Button, ButtonLink } from '../ui/button';
import { EmptyState } from '../ui/states';

const emptyAddress: ShippingAddress = {
  fullName: '',
  email: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  postalCode: '',
};

export function CheckoutView() {
  const { resolvedItems, subtotal, clear } = useCart();
  const { user, createOrder } = useAccount();
  const router = useRouter();

  const [address, setAddress] = useState<ShippingAddress>({
    ...emptyAddress,
    fullName: user?.name ?? '',
    email: user?.email ?? '',
  });
  const [delivery, setDelivery] = useState<DeliveryMethod>('standard');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (resolvedItems.length === 0) {
    return (
      <EmptyState
        title="Nothing to check out."
        body="Add a product to your bag before continuing to checkout."
        actionHref="/category"
        actionLabel="Browse products"
      />
    );
  }

  const deliveryFee = delivery === 'express' ? 299 : subtotal >= 5000 ? 0 : 149;
  const total = subtotal + deliveryFee;

  const updateAddress = (key: keyof ShippingAddress, value: string) =>
    setAddress((current) => ({ ...current, [key]: value }));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    const requiredFields: Array<keyof ShippingAddress> = [
      'fullName', 'email', 'phone', 'line1', 'city', 'state', 'postalCode',
    ];
    if (requiredFields.some((key) => !address[key].trim())) {
      setError('Please complete all required delivery fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    const digits = card.number.replace(/\D/g, '');
    if (digits.length < 12 || !/^\d{2}\/\d{2}$/.test(card.expiry.trim()) || card.cvc.replace(/\D/g, '').length < 3) {
      setError('Enter mock card details: 12–16 digits, MM/YY expiry, and 3-digit CVC.');
      return;
    }

    setSubmitting(true);
    const order = createOrder({
      items: resolvedItems.map((item) => ({
        productId: item.productId,
        productName: item.product.name,
        productSlug: item.product.slug,
        variantId: item.variantId,
        variantName: item.variant.name,
        image: item.product.gallery[0].src,
        quantity: item.quantity,
        unitPrice: item.variant.price,
      })),
      subtotal,
      deliveryFee,
      total,
      address,
      deliveryMethod: delivery,
      paymentLast4: digits.slice(-4),
    });
    clear();
    router.push(`/checkout/confirmation?order=${encodeURIComponent(order.id)}`);
  };

  return (
    <section className="section-space bg-white">
      <div className="shell-text">
        <p className="text-caption mb-5 text-muted">CHECKOUT</p>
        <h1 className="text-section">Almost yours.</h1>
        <p className="text-body mt-5 text-muted">
          This is a mock checkout. No payment is processed and no goods ship.
        </p>

        <form onSubmit={submit} className="mt-14 grid gap-16 md:grid-cols-[1fr_0.8fr]">
          <div className="space-y-16">
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.015em]">1. Delivery address</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className="text-caption text-muted">Full name *</span>
                  <input className="field" required value={address.fullName} onChange={(e) => updateAddress('fullName', e.target.value)} autoComplete="name" />
                </label>
                <label>
                  <span className="text-caption text-muted">Email *</span>
                  <input className="field" type="email" required value={address.email} onChange={(e) => updateAddress('email', e.target.value)} autoComplete="email" />
                </label>
                <label>
                  <span className="text-caption text-muted">Phone *</span>
                  <input className="field" type="tel" required value={address.phone} onChange={(e) => updateAddress('phone', e.target.value)} autoComplete="tel" />
                </label>
                <label className="sm:col-span-2">
                  <span className="text-caption text-muted">Address line 1 *</span>
                  <input className="field" required value={address.line1} onChange={(e) => updateAddress('line1', e.target.value)} autoComplete="address-line1" />
                </label>
                <label className="sm:col-span-2">
                  <span className="text-caption text-muted">Address line 2</span>
                  <input className="field" value={address.line2} onChange={(e) => updateAddress('line2', e.target.value)} autoComplete="address-line2" />
                </label>
                <label>
                  <span className="text-caption text-muted">City *</span>
                  <input className="field" required value={address.city} onChange={(e) => updateAddress('city', e.target.value)} autoComplete="address-level2" />
                </label>
                <label>
                  <span className="text-caption text-muted">State *</span>
                  <input className="field" required value={address.state} onChange={(e) => updateAddress('state', e.target.value)} autoComplete="address-level1" />
                </label>
                <label>
                  <span className="text-caption text-muted">Postal code *</span>
                  <input className="field" required value={address.postalCode} onChange={(e) => updateAddress('postalCode', e.target.value)} autoComplete="postal-code" />
                </label>
              </div>
            </div>

            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.015em]">2. Delivery method</h2>
              <div className="mt-6 flex flex-col gap-4">
                {([
                  { id: 'standard', label: 'Standard', detail: '4–6 business days', price: subtotal >= 5000 ? 'Free' : formatPrice(149) },
                  { id: 'express', label: 'Express', detail: '1–2 business days', price: formatPrice(299) },
                ] as const).map((option) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center justify-between gap-4 border-b border-line/60 py-5 transition-opacity duration-200 ${
                      delivery === option.id ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                    }`}
                  >
                    <span className="flex items-start gap-4">
                      <input
                        type="radio"
                        name="delivery"
                        checked={delivery === option.id}
                        onChange={() => setDelivery(option.id)}
                        className="mt-1 h-4 w-4 accent-accent"
                      />
                      <span>
                        <span className="block text-[16px] font-medium">{option.label}</span>
                        <span className="text-caption text-muted">{option.detail}</span>
                      </span>
                    </span>
                    <span className="text-[15px] font-medium">{option.price}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.015em]">3. Mock payment</h2>
              <p className="text-caption mt-2 text-muted">Use any test card number, e.g. 4242 4242 4242 4242.</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className="text-caption text-muted">Card number</span>
                  <input
                    className="field"
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                    value={card.number}
                    onChange={(e) => setCard((c) => ({ ...c, number: e.target.value }))}
                  />
                </label>
                <label>
                  <span className="text-caption text-muted">Expiry (MM/YY)</span>
                  <input
                    className="field"
                    placeholder="12/28"
                    value={card.expiry}
                    onChange={(e) => setCard((c) => ({ ...c, expiry: e.target.value }))}
                  />
                </label>
                <label>
                  <span className="text-caption text-muted">CVC</span>
                  <input
                    className="field"
                    inputMode="numeric"
                    placeholder="123"
                    value={card.cvc}
                    onChange={(e) => setCard((c) => ({ ...c, cvc: e.target.value }))}
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className="text-caption text-muted">Name on card</span>
                  <input
                    className="field"
                    value={card.name}
                    onChange={(e) => setCard((c) => ({ ...c, name: e.target.value }))}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="md:sticky md:top-20 md:self-start">
            <h2 className="text-[24px] font-semibold tracking-[-0.015em]">Order summary</h2>
            <ul className="mt-8">
              {resolvedItems.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 border-b border-line/60 py-5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-surface">
                    <Image src={item.product.gallery[0].src} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-medium">{item.product.name}</p>
                    <p className="text-caption text-muted">{item.variant.name} · Qty {item.quantity}</p>
                  </div>
                  <span className="text-[15px] font-medium tabular-nums">{formatPrice(item.lineTotal)}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-8 space-y-3 text-[15px]">
              <div className="flex justify-between text-muted"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              <div className="flex justify-between text-muted"><dt>Delivery</dt><dd>{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</dd></div>
              <div className="flex justify-between border-t border-line/60 pt-4 text-[20px] font-semibold text-ink">
                <dt>Total</dt><dd className="tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>

            {error ? (
              <p role="alert" className="mt-6 text-caption text-[#d70015]">{error}</p>
            ) : null}

            <div className="mt-8">
              <Button type="submit" variant="primary" loading={submitting} className="w-full">
                {submitting ? 'Placing order' : `Place order · ${formatPrice(total)}`}
              </Button>
            </div>
            <p className="text-caption mt-4 text-muted">
              By placing a mock order you agree this is a demonstration of the checkout flow.
            </p>
            <ButtonLink href="/bag" variant="secondary" className="mt-6 w-full">Back to bag</ButtonLink>
          </div>
        </form>
      </div>
    </section>
  );
}
