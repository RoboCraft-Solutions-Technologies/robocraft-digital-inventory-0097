'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { brand, navItems } from '../../data/navigation';
import { useCart } from '../../providers/cart-provider';
import { SearchOverlay } from './search-overlay';

const EASE = [0.25, 0.1, 0.25, 1] as const;

export function SiteNav() {
  const pathname = usePathname();
  const { count } = useCart();
  const reducedMotion = useReducedMotion();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setActiveMenu(null);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const openItem = navItems.find((item) => item.label === activeMenu);

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-50 border-b border-line/40 bg-white/75 backdrop-blur-xl"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <nav aria-label="Primary" className="mx-auto flex h-11 max-w-[1024px] items-center justify-between px-6">
          <Link
            href="/"
            className="text-caption font-semibold tracking-[0.02em] text-ink transition-opacity duration-200 hover:opacity-70"
            aria-label={`${brand.name} home`}
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-white">
              R
            </span>
            <span className="ml-2">{brand.name}</span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isActive = activeMenu === item.label;
              return (
                <li key={item.label} className="flex h-11 items-center">
                  {hasChildren ? (
                    <button
                      type="button"
                      className="text-caption text-ink/85 transition-opacity duration-200 hover:opacity-60"
                      aria-expanded={isActive}
                      aria-controls="mega-menu"
                      onMouseEnter={() => setActiveMenu(item.label)}
                      onFocus={() => setActiveMenu(item.label)}
                      onClick={() => setActiveMenu(isActive ? null : item.label)}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-caption text-ink/85 transition-opacity duration-200 hover:opacity-60"
                      onMouseEnter={() => setActiveMenu(null)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-5">
            <button
              type="button"
              className="text-caption text-ink/85 transition-opacity duration-200 hover:opacity-60"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              onMouseEnter={() => setActiveMenu(null)}
            >
              Search
            </button>
            <Link
              href="/bag"
              className="text-caption text-ink/85 transition-opacity duration-200 hover:opacity-60"
              aria-label={`Bag, ${count} ${count === 1 ? 'item' : 'items'}`}
              onMouseEnter={() => setActiveMenu(null)}
            >
              Bag{count > 0 ? <span className="ml-1 text-accent">({count})</span> : null}
            </Link>
            <button
              type="button"
              className="text-caption text-ink/85 transition-opacity duration-200 hover:opacity-60 md:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {openItem?.children?.length ? (
            <motion.div
              id="mega-menu"
              key={openItem.label}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.3, ease: EASE }}
              className="absolute inset-x-0 top-full hidden border-b border-line/40 bg-white/95 backdrop-blur-2xl md:block"
            >
              <div className="mx-auto max-w-[1024px] px-6 py-12">
                <p className="text-caption mb-6 text-muted">{openItem.label}</p>
                <ul className="grid grid-cols-4 gap-x-8 gap-y-6">
                  {openItem.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="group block transition-opacity duration-200 hover:opacity-70"
                        onClick={() => setActiveMenu(null)}
                      >
                        <span className="text-[19px] font-semibold tracking-[-0.015em] text-ink">
                          {child.label}
                        </span>
                        <span className="mt-2 block text-caption text-muted">{child.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-menu"
              key="mobile-menu"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.3, ease: EASE }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-44px)] overflow-y-auto border-b border-line/40 bg-white/95 backdrop-blur-2xl md:hidden"
            >
              <ul className="px-6 py-4">
                {navItems.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const expanded = mobileSection === item.label;
                  return (
                    <li key={item.label} className="border-b border-line/40 last:border-0">
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className="flex w-full items-center justify-between py-4 text-left text-[21px] font-semibold tracking-[-0.015em] text-ink"
                            aria-expanded={expanded}
                            onClick={() => setMobileSection(expanded ? null : item.label)}
                          >
                            {item.label}
                            <span className="text-muted" aria-hidden="true">{expanded ? '−' : '+'}</span>
                          </button>
                          <AnimatePresence>
                            {expanded ? (
                              <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pb-4 pl-4">
                                {item.children?.map((child) => (
                                  <li key={child.href}>
                                    <Link href={child.href} className="block py-2 text-body text-muted hover:text-ink">
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            ) : null}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link href={item.href} className="block py-4 text-[21px] font-semibold tracking-[-0.015em] text-ink">
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  );
}
