import { getImageProps } from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LineupCarousel } from '../../components/product/lineup-carousel';
import { PinnedStory } from '../../components/motion/pinned-story';
import { ButtonLink } from '../../components/ui/button';
import { Reveal } from '../../components/ui/reveal';
import { AvailabilityBadge } from '../../components/ui/states';
import { products } from '../../data/catalogue';
import { formatPrice, publicAvailability } from '../../data/repository';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return {
    title: product?.name ?? 'Product',
    description: product?.description,
  };
}

export default async function ProductStoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const related = products.filter((item) => item.slug !== slug).slice(0, 4);
  const firstVariant = product.variants[0];
  const availability = publicAvailability(firstVariant.onHand, firstVariant.reserved);

  const desktop = getImageProps({
    src: product.heroDesktop,
    alt: `${product.name}, studio view`,
    fill: true,
    priority: true,
    sizes: '100vw',
  });
  const mobile = getImageProps({
    src: product.heroMobile,
    alt: `${product.name}, studio view`,
    fill: true,
    sizes: '100vw',
  });

  return (
    <>
      <section aria-labelledby="product-title" className="relative overflow-hidden bg-surface">
        <div className="relative aspect-[4/5] w-full md:aspect-[16/9]">
          <picture>
            <source media="(max-width: 767px)" srcSet={mobile.props.srcSet} sizes={mobile.props.sizes} />
            <img {...desktop.props} className="object-cover object-center" />
          </picture>
          <div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-[7%] text-center md:pt-[6%]">
            <p className="text-caption mb-3 font-medium text-muted">{product.name}</p>
            <h1 id="product-title" className="text-hero max-w-[960px] text-ink">
              {product.tagline}
            </h1>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
              <span className="text-[19px] font-medium tabular-nums">
                From {formatPrice(product.startingPrice)}
              </span>
              <AvailabilityBadge availability={availability} />
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href={`/products/${product.slug}/buy`} variant="dark">Buy now</ButtonLink>
              <a href="#story" className="pill-button pill-light">Read the story</a>
            </div>
          </div>
        </div>
      </section>

      <div id="story">
        <PinnedStory
          eyebrow={`${product.name.toUpperCase()} / STORY`}
          name={product.name}
          steps={product.chapters.map((chapter) => ({
            label: chapter.eyebrow,
            title: chapter.title,
            body: chapter.body,
          }))}
          images={product.gallery.map((image) => image.src)}
          ctaHref={`/products/${product.slug}/buy`}
          ctaLabel="Choose your variant"
          dark
        />
      </div>

      <section className="section-space bg-white">
        <Reveal className="shell-text">
          <p className="text-caption mb-5 text-muted">THE DETAILS</p>
          <h2 className="text-section">Built with intention.</h2>
          <p className="text-body mt-6 max-w-[680px] text-muted">{product.description}</p>

          <div className="mt-16 grid gap-14 md:grid-cols-2">
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.015em]">Specifications</h3>
              <dl className="mt-6">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-8 border-b border-line/60 py-4 text-[15px]">
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="text-right font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.015em]">In the box</h3>
              <ul className="mt-6">
                {product.inTheBox.map((item) => (
                  <li key={item} className="border-b border-line/60 py-4 text-[15px] text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            <ButtonLink href={`/products/${product.slug}/buy`} variant="primary">Buy {product.name}</ButtonLink>
            <ButtonLink href="/category" variant="secondary">Compare with others</ButtonLink>
          </div>
        </Reveal>
      </section>

      <LineupCarousel items={related} />
    </>
  );
}
