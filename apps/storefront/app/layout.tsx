import type { Metadata, Viewport } from 'next';
import { MotionConfig } from 'framer-motion';
import { SiteFooter } from './components/layout/site-footer';
import { SiteNav } from './components/layout/site-nav';
import { brand } from './data/navigation';
import { AccountProvider } from './providers/account-provider';
import { CartProvider } from './providers/cart-provider';
import { SmoothScroll } from './providers/smooth-scroll';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | ${brand.tagline}`,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-ink">
        <a className="skip-link" href="#main">Skip to content</a>
        <MotionConfig reducedMotion="user">
          <AccountProvider>
            <CartProvider>
              <SmoothScroll />
              <SiteNav />
              <main id="main">{children}</main>
              <SiteFooter />
            </CartProvider>
          </AccountProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
