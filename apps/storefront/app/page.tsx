import Image from 'next/image';
import { SiteHeader, SiteFooter } from './components/site-chrome';

export const metadata = {
  title: 'RoboCraft | Home',
  description: 'Robotics kits and components for curious builders',
};

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  stock: string;
  tone: string;
  slug: string;
  image: string;
  description?: string;
}

export default async function Home() {
  let products: Product[] = [];

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:4000'}/api/products`, {
      cache: 'no-store',
      headers: { 'Accept': 'application/json' },
    });

    if (!res.ok) throw new Error(`API responded with ${res.status}`);

    const data = await res.json();
    products = Array.isArray(data) ? data : (data.products || []);
    
    products = products.map((p: any) => ({
      id: p.id || 'prod-' + Math.random().toString(36).slice(2),
      name: p.name || 'Unnamed Product',
      category: p.category || 'Components',
      price: p.price || '₹0',
      stock: p.stock || 'In stock',
      tone: p.tone || 'circuit',
      slug: p.slug || 'product',
      image: p.image || '/placeholder.jpg',
      description: p.description,
    })).filter((p: Product) => p.name && p.name !== 'Unnamed Product');
  } catch (error) {
    console.warn('Failed to fetch products, using fallback data:', error);
    products = [
      {
        id: '1',
        name: 'RoboCraft X1 Explorer',
        category: 'Robotics kit',
        price: '₹8,499',
        stock: 'In stock',
        tone: 'rover',
        slug: 'robo-craft-x1-explorer',
        image: '/placeholder-hero.jpg',
        description: 'A robotics kit that turns big ideas into things that move.',
      },
      {
        id: '2',
        name: 'Circuit Lab Starter',
        category: 'Electronics',
        price: '₹2,799',
        stock: 'Only 4 left',
        tone: 'circuit',
        slug: 'circuit-lab-starter',
        image: '/placeholder-product.jpg',
        description: 'Start experimenting with electronics.',
      },
      {
        id: '3',
        name: 'Servo Motion Pack',
        category: 'Components',
        price: '₹1,299',
        stock: 'In stock',
        tone: 'servo',
        slug: 'servo-motion-pack',
        image: '/placeholder-product.jpg',
        description: 'Give your next build a little more motion.',
      },
    ];
  }

  return (
    <main id="top">
      <SiteHeader />
      <div className="announcement">
        <span>Tools for curious minds.</span>
        <a href="#shop">
          Explore RoboCraft
          <svg aria-hidden="true" viewBox="0 0 16 16">
            <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
          </svg>
        </a>
      </div>

      <section className="hero-panel" id="robotics">
        <div className="hero-copy">
          <p className="eyebrow">Meet the RoboCraft X1</p>
          <h1>Build what's next.</h1>
          <p className="hero-subtitle">
            A robotics kit that turns big ideas into things that move.
          </p>
          <div className="hero-actions">
            <a className="pill primary-pill" href="#shop">
              Explore X1
              <svg aria-hidden="true" viewBox="0 0 16 16">
                <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
              </svg>
            </a>
            <a className="text-link" href="#shop">
              Buy
              <svg aria-hidden="true" viewBox="0 0 16 16">
                <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
              </svg>
            </a>
          </div>
        </div>
        <div className="media-slot hero-media" role="img" aria-label="RoboCraft X1 product image">
          <Image
            src="/placeholder-hero.jpg"
            alt="RoboCraft X1 Explorer robotics kit"
            width={800}
            height={400}
            loading="lazy"
            fill
          />
        </div>
      </section>

      <section className="feature-grid" aria-label="Explore RoboCraft">
        {products.slice(0, 3).map((product) => (
          <article className="feature-panel" key={product.id} id={product.tone}>
            <div className="feature-copy">
              <p className="eyebrow">{product.category}</p>
              <h2>{product.name}</h2>
              <p>{product.description || 'Start experimenting with ' + product.category.toLowerCase() + '.'}</p>
              <div className="feature-actions">
                <a className="text-link" href="#shop">
                  Learn more
                  <svg aria-hidden="true" viewBox="0 0 16 16">
                    <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
                  </svg>
                </a>
                <a className="text-link" href="#shop">
                  Buy
                  <svg aria-hidden="true" viewBox="0 0 16 16">
                    <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`media-slot feature-media ${product.tone}-media`} role="img" aria-label={product.name + ' image'}>
              <Image
                src={product.image}
                alt={product.name + ' product image'}
                width={400}
                height={300}
                loading="lazy"
              />
            </div>
          </article>
        ))}
      </section>

      <section className="learning-panel" id="learn">
        <div className="learning-copy">
          <p className="eyebrow">RoboCraft learning</p>
          <h2>Curiosity looks good on you.</h2>
          <p>Build, test, adjust, repeat. Find your next project in the workshop.</p>
          <a className="text-link" href="#shop">
            Explore the workshop
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
            </svg>
          </a>
        </div>
        <div className="media-slot learning-media" role="img" aria-label="RoboCraft learning image">
          <Image
            src="/placeholder-learning.jpg"
            alt="RoboCraft learning workshop scene"
            width={800}
            height={400}
            loading="lazy"
            fill
          />
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="shop-heading">
          <div>
            <p className="eyebrow">The RoboCraft lineup</p>
            <h2>Find your next build.</h2>
          </div>
          <a href="#robotics">Shop all
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
            </svg>
          </a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className={`media-slot product-media ${product.tone}-media`} role="img" aria-label={product.name + ' image'}>
                <Image
                  src={product.image}
                  alt={product.name + ' product image'}
                  width={300}
                  height={200}
                  loading="lazy"
                />
              </div>
              <p className="eyebrow">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
              <div className="product-bottom">
                <span className={product.stock.startsWith('Only') ? 'stock low' : 'stock'}>
                  {product.stock}
                </span>
                <a className="buy-button" href="#shop">
                  Buy
                  <svg aria-hidden="true" viewBox="0 0 16 16">
                    <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}