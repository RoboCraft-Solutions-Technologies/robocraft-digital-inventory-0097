import Link from 'next/link';
import { brand, footerColumns } from '../../data/navigation';

export function SiteFooter() {
  return (
    <footer className="bg-surface text-muted">
      <div className="mx-auto max-w-[980px] px-6 py-16">
        <p className="text-caption">
          {brand.tagline} Built for hands-on learning, fearless tinkering, and the joy of
          figuring it out.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-caption font-semibold text-ink">{column.title}</h2>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-caption text-muted transition-colors duration-200 hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-caption">
          <span>Copyright © {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span>Prices in INR. Availability shown is sample data.</span>
        </div>
      </div>
    </footer>
  );
}
