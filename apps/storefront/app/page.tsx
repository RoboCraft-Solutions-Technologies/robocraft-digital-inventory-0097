import { getImageProps } from 'next/image';
import { LineupCarousel } from './components/product/lineup-carousel';
import { ParallaxImage } from './components/motion/parallax-image';
import { PinnedStory } from './components/motion/pinned-story';
import { ButtonLink } from './components/ui/button';
import { Reveal, RevealItem, RevealStagger } from './components/ui/reveal';
import { products } from './data/catalogue';

export default function Home() {
  const featured = products.filter((product) => product.featured);
  const x1 = products[0];
  const circuit = products[1];
  const servo = products[2];

  const desktop = getImageProps({
    src: x1.heroDesktop,
    alt: 'RoboCraft X1 Explorer rover kit, studio view',
    fill: true,
    priority: true,
    sizes: '100vw',
  });
  const mobile = getImageProps({
    src: x1.heroMobile,
    alt: 'RoboCraft X1 Explorer rover kit, studio view',
    fill: true,
    sizes: '100vw',
  });

  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-surface">
        <div className="relative aspect-[4/5] w-full md:aspect-[16/9]">
          <picture>
            <source media="(max-width: 767px)" srcSet={mobile.props.srcSet} sizes={mobile.props.sizes} />
            <img {...desktop.props} className="object-cover object-center" />
          </picture>
          <div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-[7%] text-center md:pt-[6%]">
            <p className="text-caption mb-3 font-medium text-muted">ROBOCRAFT X1 EXPLORER</p>
            <h1 id="hero-title" className="text-hero max-w-[920px] text-ink">
              Make the future move.
            </h1>
            <p className="text-body mt-4 max-w-[540px] text-muted">
              A build-from-scratch rover for curious minds. Start with a spark, finish with something real.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href={`/products/${x1.slug}`} variant="dark">Explore X1</ButtonLink>
              <ButtonLink href={`/products/${x1.slug}/buy`} variant="light">Buy</ButtonLink>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-6 flex justify-center px-6">
            <span className="text-caption text-muted">From ₹8,499 · In stock</span>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <Reveal className="shell-text text-center">
          <p className="text-caption mb-6 text-muted">DESIGNED TO BE UNDERSTOOD</p>
          <h2 className="text-section">Good ideas deserve good tools.</h2>
          <p className="text-body mx-auto mt-8 max-w-[680px] text-muted">
            Robotics kits and components made for hands-on learning, fearless tinkering, and the
            joy of figuring it out. Every part is modular, labelled, and built to be opened.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/category" variant="primary">Shop the collection</ButtonLink>
            <ButtonLink href="/support#how-it-works" variant="secondary">How it works</ButtonLink>
          </div>
        </Reveal>
      </section>

      <PinnedStory
        eyebrow="FEATURED / 01"
        name={circuit.name}
        dark
        steps={circuit.chapters.map((chapter) => ({
          label: chapter.eyebrow,
          title: chapter.title,
          body: chapter.body,
        }))}
        images={circuit.gallery.map((image) => image.src)}
        ctaHref={`/products/${circuit.slug}`}
        ctaLabel={`Discover ${circuit.name}`}
      />

      <section className="relative overflow-hidden bg-black">
        <div className="relative aspect-[4/5] w-full md:aspect-[16/9]">
          <ParallaxImage
            src={servo.darkHero}
            alt="Servo Motion Pack in low light"
            sizes="100vw"
            strength={14}
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-[8%] text-center">
            <p className="text-caption mb-3 text-white/55">SERVO MOTION PACK</p>
            <h2 className="text-hero max-w-[900px] text-white">Precision in every turn.</h2>
            <p className="text-body mt-4 max-w-[520px] text-white/70">
              Metal gears, four servos, and a mounting system that holds its position.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ButtonLink href={`/products/${servo.slug}`} variant="light">See the details</ButtonLink>
              <ButtonLink href={`/products/${servo.slug}/buy`} variant="outline-light">Buy</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <PinnedStory
        eyebrow="FEATURED / 02"
        name={x1.name}
        steps={x1.chapters.map((chapter) => ({
          label: chapter.eyebrow,
          title: chapter.title,
          body: chapter.body,
        }))}
        images={x1.gallery.map((image) => image.src)}
        ctaHref={`/products/${x1.slug}/buy`}
        ctaLabel="Buy X1 Explorer"
      />

      <LineupCarousel items={featured} dark />

      <section className="section-space bg-black text-white">
        <RevealStagger className="shell-text text-center">
          <RevealItem>
            <p className="text-caption mb-6 text-white/50">START BUILDING</p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-section">Your next build starts here.</h2>
          </RevealItem>
          <RevealItem>
            <p className="text-body mx-auto mt-6 max-w-[560px] text-white/65">
              Browse the full lineup, compare specifications, or find the right kit for your first experiment.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/category" variant="light">View all products</ButtonLink>
              <ButtonLink href="/search" variant="outline-light">Search</ButtonLink>
            </div>
          </RevealItem>
        </RevealStagger>
      </section>

    </>
  );
}
