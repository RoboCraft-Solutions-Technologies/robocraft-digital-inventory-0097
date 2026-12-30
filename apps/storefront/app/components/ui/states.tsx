import Link from 'next/link';
import type { Availability } from '../../data/types';
import { ButtonLink } from './button';

export function AvailabilityBadge({ availability, dark = false }: { availability: Availability; dark?: boolean }) {
  const dotColor =
    availability.status === 'OUT_OF_STOCK'
      ? 'bg-[#ff6961]'
      : availability.status === 'LOW_STOCK'
        ? 'bg-[#ff9f0a]'
        : 'bg-[#30d158]';
  return (
    <span className={`inline-flex items-center gap-2 text-caption ${dark ? 'text-white/70' : 'text-muted'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      {availability.displayLabel}
    </span>
  );
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  label,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-4" role="group" aria-label={label}>
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full text-body transition-colors duration-200 hover:bg-surface disabled:opacity-30"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
      >
        −
      </button>
      <span className="min-w-6 text-center text-[17px] font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full text-body transition-colors duration-200 hover:bg-surface disabled:opacity-30"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
      >
        +
      </button>
    </div>
  );
}

export function Skeleton({ className = 'h-6 w-full' }: { className?: string }) {
  return <div className={`animate-pulse bg-surface ${className}`} aria-hidden="true" />;
}

export function EmptyState({
  title,
  body,
  actionHref = '/category',
  actionLabel = 'Explore products',
}: {
  title: string;
  body: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="shell-text section-space text-center">
      <p className="text-caption mb-4 text-muted">ROBOCRAFT</p>
      <h1 className="text-section">{title}</h1>
      <p className="text-body mx-auto mt-6 max-w-[520px] text-muted">{body}</p>
      <div className="mt-10 flex justify-center">
        <ButtonLink href={actionHref} variant="primary">{actionLabel}</ButtonLink>
      </div>
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong.',
  body,
  onRetry,
}: {
  title?: string;
  body?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="shell-text section-space text-center">
      <h1 className="text-section">{title}</h1>
      <p className="text-body mx-auto mt-6 max-w-[520px] text-muted">
        {body ?? 'Please try again or return to the store.'}
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          className="pill-button pill-primary"
          onClick={() => (onRetry ? onRetry() : window.location.reload())}
        >
          Try again
        </button>
        <ButtonLink href="/" variant="secondary">Go home</ButtonLink>
      </div>
    </div>
  );
}

export function Accordion({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  return (
    <div className="mx-auto max-w-[980px]">
      {items.map((item, index) => (
        <details key={item.question} open={index === 0} className="group border-b border-line py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[21px] font-semibold tracking-[-0.015em] marker:hidden">
            {item.question}
            <span className="text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="text-body mt-4 max-w-[720px] text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-link">{children}</Link>;
}
