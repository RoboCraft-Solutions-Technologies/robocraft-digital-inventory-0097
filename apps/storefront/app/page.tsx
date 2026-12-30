import { getImageProps } from 'next/image';
import Link from 'next/link';

const alt = 'RoboCraft X1 Explorer robotics kit — labelled placeholder image';

export default function Home() {
  const desktop = getImageProps({
    src: '/media/hero-x1-desktop.webp',
    alt,
    fill: true,
    priority: true,
    sizes: '100vw',
  });
  const mobile = getImageProps({
    src: '/media/hero-x1-mobile.webp',
    alt,
    fill: true,
    sizes: '100vw',
  });

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-surface">
      <div className="relative aspect-[4/5] w-full md:aspect-[16/9]">
        <picture>
          <source media="(max-width: 767px)" srcSet={mobile.props.srcSet} sizes={mobile.props.sizes} />
          <img {...desktop.props} className="object-cover object-center" />
        </picture>
        <div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-[8%] text-center md:pt-[7%]">
          <p className="text-caption mb-3 font-medium text-muted">ROBOCRAFT X1 EXPLORER</p>
          <h1 id="hero-title" className="text-hero max-w-[900px] text-ink">
            Make the future move.
          </h1>
          <p className="text-body mt-4 max-w-[520px] text-muted">
            A build-from-scratch rover for curious minds. Start with a spark, finish with
            something real.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/products/robocraft-x1-explorer" className="pill-button pill-primary">
              Learn more
            </Link>
            <Link href="/products/robocraft-x1-explorer/buy" className="pill-button pill-secondary">
              Buy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
