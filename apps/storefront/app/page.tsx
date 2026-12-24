import { Arrow, SiteFooter, SiteHeader } from './components/site-chrome';

const products = [
  { name: 'RoboCraft X1 Explorer', category: 'Robotics kit', price: '₹8,499', stock: 'In stock', tone: 'rover' },
  { name: 'Circuit Lab Starter', category: 'Electronics', price: '₹2,799', stock: 'Only 4 left', tone: 'circuit' },
  { name: 'Servo Motion Pack', category: 'Components', price: '₹1,299', stock: 'In stock', tone: 'servo' },
];

export default function Home() {
  return (
    <main id="top">
      <SiteHeader />
      <div className="announcement"><span>Tools for curious minds.</span><a href="#shop">Explore RoboCraft <Arrow /></a></div>

      <section className="hero-panel" id="robotics">
        <div className="hero-copy">
          <p className="eyebrow">Meet the RoboCraft X1</p>
          <h1>Build what’s next.</h1>
          <p className="hero-subtitle">A robotics kit that turns big ideas into things that move.</p>
          <div className="hero-actions"><a className="pill primary-pill" href="#shop">Explore X1 <Arrow /></a><a className="text-link" href="#shop">Buy <Arrow /></a></div>
        </div>
        {/* Replace this reserved visual area with the customer supplied X1 product image. */}
        <div className="media-slot hero-media" role="img" aria-label="RoboCraft X1 product image area" />
      </section>

      <section className="feature-grid" aria-label="Explore RoboCraft">
        <article className="feature-panel feature-light" id="electronics">
          <div className="feature-copy"><p className="eyebrow">Electronics</p><h2>Make the<br />connection.</h2><p>Start experimenting with the Circuit Lab Starter.</p><div className="feature-actions"><a className="text-link" href="#shop">Learn more <Arrow /></a><a className="text-link" href="#shop">Buy <Arrow /></a></div></div>
          {/* Replace this reserved visual area with the customer supplied Circuit Lab image. */}
          <div className="media-slot feature-media circuit-media" role="img" aria-label="Circuit Lab Starter image area" />
        </article>
        <article className="feature-panel feature-cool" id="components">
          <div className="feature-copy"><p className="eyebrow">Components</p><h2>More ways<br />to move.</h2><p>Give your next build a little more motion.</p><div className="feature-actions"><a className="text-link" href="#shop">Learn more <Arrow /></a><a className="text-link" href="#shop">Buy <Arrow /></a></div></div>
          {/* Replace this reserved visual area with the customer supplied Servo Motion Pack image. */}
          <div className="media-slot feature-media servo-media" role="img" aria-label="Servo Motion Pack image area" />
        </article>
      </section>

      <section className="learning-panel" id="learn">
        <div className="learning-copy"><p className="eyebrow">RoboCraft learning</p><h2>Curiosity<br />looks good<br />on you.</h2><p>Build, test, adjust, repeat. Find your next project in the workshop.</p><a className="text-link" href="#shop">Explore the workshop <Arrow /></a></div>
        {/* Reserved for a customer supplied workshop or learning image. */}
        <div className="media-slot learning-media" role="img" aria-label="RoboCraft learning image area" />
      </section>

      <section className="shop-section" id="shop">
        <div className="shop-heading"><div><p className="eyebrow">The RoboCraft lineup</p><h2>Find your next build.</h2></div><a className="text-link" href="#robotics">Shop all <Arrow /></a></div>
        <div className="product-grid">{products.map((product) => <article className="product-card" key={product.name}>
          {/* Replace this reserved visual area with the customer supplied product image. */}
          <div className={`media-slot product-media ${product.tone}-media`} role="img" aria-label={`${product.name} image area`} />
          <p className="eyebrow">{product.category}</p><h3>{product.name}</h3><p className="product-price">{product.price}</p>
          <div className="product-bottom"><span className={product.stock.startsWith('Only') ? 'stock low' : 'stock'}>{product.stock}</span><a className="buy-button" href="#shop">Buy <Arrow /></a></div>
        </article>)}</div>
      </section>
      <SiteFooter />
    </main>
  );
}
