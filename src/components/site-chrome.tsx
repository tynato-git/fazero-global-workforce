import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

function BrandLogo() {
  return (
    <Link to="/" className="brand-link" aria-label="Fazero International home">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 40 40" role="presentation">
          <path
            d="M7 6.5h11.8v11.8H7zM21.2 6.5H33v11.8H21.2zM7 20.7h11.8v11.8H7z"
            fill="currentColor"
          />
          <path d="M21.2 20.7H33v11.8H21.2z" fill="var(--brand-lime)" />
        </svg>
      </span>
      <span className="brand-wordmark">
        fazero<span>international</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandLogo />
        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/services" onClick={closeMenu}>
            Services
          </Link>
          <Link to="/about" onClick={closeMenu}>
            About us
          </Link>
          <Link to="/" hash="contact" className="mobile-nav-cta" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={15} />
          </Link>
        </nav>
        <div className="header-actions">
          <Link to="/" hash="contact" className="button button-dark button-small">
            Let’s talk <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <BrandLogo />
          <p>Thoughtful people operations for teams ready to grow across borders.</p>
        </div>
        <div className="footer-link-column">
          <p className="footer-label">EXPLORE</p>
          <Link to="/services">Services</Link>
          <Link to="/about">About us</Link>
          <Link to="/" hash="contact">
            Get in touch
          </Link>
        </div>
        <div className="footer-link-column footer-contact-column">
          <p className="footer-label">SAY HELLO</p>
          <a href="mailto:fazerointernational@gmail.com">
            fazerointernational@gmail.com <ArrowUpRight size={14} />
          </a>
          <span>Chennai · Trichy</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Fazero International</span>
        <span>People-first, everywhere.</span>
      </div>
    </footer>
  );
}
