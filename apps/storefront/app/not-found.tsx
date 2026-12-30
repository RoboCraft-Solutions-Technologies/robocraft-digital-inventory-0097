import { ButtonLink } from './components/ui/button';
import { Reveal } from './components/ui/reveal';

export default function NotFound() {
  return (
    <section className="section-space bg-black text-white">
      <Reveal className="shell-text">
        <p className="text-caption mb-6 text-white/50">404 / NOT FOUND</p>
        <h1 className="text-hero max-w-[900px] text-white">This path went off course.</h1>
        <p className="text-body mt-7 max-w-[540px] text-white/65">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to
          the workbench.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="light">Go home</ButtonLink>
          <ButtonLink href="/category" variant="outline-light">Browse products</ButtonLink>
          <ButtonLink href="/search" variant="outline-light">Search</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
