import Link from 'next/link';
import { brand, footerColumns } from '../../data/navigation';

export function SiteFooter() {
  return (
    <footer className="bg-black text-white/70">
      <div className="mx-auto max-w-[980px] px-6 py-20 md:py-28">
        <p className="text-caption text-white/50">{brand.name}</p>
        <p className="mt-4 text-section max-w-[760px] text-white">{brand.tagline}</p>

        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-white/15 pt-12 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-caption font-semibold text-white">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-caption text-white/65 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8 text-caption text-white/45">
          <span>Copyright © {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span>Prices in INR. Mock storefront — no payments are processed.</span>
        </div>
      </div>
    </footer>
  );
}
