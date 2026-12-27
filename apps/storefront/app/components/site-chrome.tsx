import ThemeToggle from '../theme-toggle';

function BrandLogo() {
  return (
    <span className="brand-logo" aria-hidden="true">
      <img className="logo-for-light" src="/brand/robocraft-light.png" alt="RoboCraft" />
      <img className="logo-for-dark" src="/brand/robocraft-dark.png" alt="RoboCraft" />
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M3.25 8h9.5M8.5 3.75 12.75 8 8.5 12.25" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <circle cx="8.8" cy="8.8" r="5.7" />
      <path d="m13.1 13.1 4 4" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4.5 6.5h11l.8 10h-12.6l.8-10Z" />
      <path d="M7 7V5a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="global-nav">
      <a className="wordmark" href="/" aria-label="RoboCraft home">
        <BrandLogo />
      </a>
      <nav className="primary-nav" aria-label="Main navigation">
        <a href="/#shop">Shop</a>
        <a href="/#robotics">Robotics</a>
        <a href="/#electronics">Electronics</a>
        <a href="/#components">Components</a>
        <a href="/#learn">Learn</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-button" aria-label="Search" title="Search">
          <SearchIcon />
        </button>
        <button
          className="icon-button bag-button"
          aria-label="Shopping bag"
          title="Shopping bag"
        >
          <BagIcon />
          <span>0</span>
        </button>
        <ThemeToggle />
        <details className="mobile-menu">
          <summary aria-label="Open navigation">
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="M3 6h14M3 10h14M3 14h14" />
            </svg>
          </summary>
          <div className="mobile-menu-panel">
            <a href="/#shop">Shop</a>
            <a href="/#robotics">Robotics</a>
            <a href="/#electronics">Electronics</a>
            <a href="/#components">Components</a>
            <a href="/#learn">Learn</a>
            <a href="/faqs">FAQs</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="http://localhost:3001">Studio</a>
          </div>
        </details>
        <a className="studio-link" href="http://localhost:3001">Studio</a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="wordmark" href="/" aria-label="RoboCraft home">
          <BrandLogo />
        </a>
        <span>Robotics, ready to build.</span>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <a href="/#shop">Shop</a>
        <a href="/#robotics">Robotics</a>
        <a href="/#electronics">Electronics</a>
        <a href="/#components">Components</a>
        <a href="/faqs">FAQs</a>
        <a href="/privacy-policy">Privacy Policy</a>
      </nav>
      <div className="footer-bottom">
        <span>Copyright © 2026 RoboCraft. All rights reserved.</span>
        <span>India</span>
      </div>
    </footer>
  );
}