'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAccount } from '../../providers/account-provider';
import { Button, ButtonLink } from '../ui/button';

export function SignInView() {
  const { user, signIn } = useAccount();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') || '/account';
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) router.replace(next.startsWith('/') ? next : '/account');
  }, [user, next, router]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address to continue.');
      return;
    }
    setError(null);
    setSubmitting(true);
    signIn(email, name);
    router.push(next.startsWith('/') ? next : '/account');
  };

  return (
    <section className="section-space bg-white">
      <div className="shell-text">
        <p className="text-caption mb-5 text-muted">YOUR ACCOUNT</p>
        <h1 className="text-section">Welcome back.</h1>
        <p className="text-body mt-6 max-w-[600px] text-muted">
          Sign in with any email address to view your orders and track deliveries. This is a
          local mock account — no password is required and nothing leaves your browser.
        </p>

        <form onSubmit={submit} className="mt-14 max-w-[560px]" noValidate>
          <label className="block">
            <span className="text-caption text-muted">Email address</span>
            <input
              type="email"
              className="field"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label className="mt-8 block">
            <span className="text-caption text-muted">Name (optional)</span>
            <input
              type="text"
              className="field"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              autoComplete="name"
            />
          </label>

          {error ? (
            <p role="alert" className="mt-6 text-caption text-[#d70015]">{error}</p>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button type="submit" variant="primary" loading={submitting}>
              Continue
            </Button>
            <ButtonLink href="/category" variant="secondary">Continue as guest</ButtonLink>
          </div>
        </form>

        <div className="mt-20 border-t border-line/60 pt-8">
          <p className="text-caption text-muted">
            By continuing you agree this is a demonstration storefront. Need help?{' '}
            <Link href="/support" className="text-link">Visit support</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
