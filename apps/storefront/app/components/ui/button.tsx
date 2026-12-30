import Link from 'next/link';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'dark' | 'light' | 'outline-light';

const styles: Record<Variant, string> = {
  primary: 'pill-primary',
  secondary: 'pill-secondary',
  dark: 'pill-dark',
  light: 'pill-light',
  'outline-light': 'pill-outline-light',
};

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  disabled?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  loading = false,
}: CommonProps & {
  onClick?: () => void;
  type?: 'button' | 'submit';
  loading?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`pill-button ${styles[variant]} ${className}`}
    >
      {loading ? <span aria-hidden="true">···</span> : null}
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = 'primary',
  className = '',
  external = false,
}: CommonProps & { href: string; external?: boolean }) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`pill-button ${styles[variant]} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`pill-button ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
