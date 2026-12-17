import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../data/cafeData';
import { BrandLogo, WhatsAppIcon } from './Icons';

export default function Navbar({ totalOrderCount, onOpenOrderDrawer }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <BrandLogo />

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#craft">Our Craft</a>
          <a href="#location">Location</a>
        </nav>

        <div className="nav-actions">
          {totalOrderCount > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-sm nav-bag-btn"
              onClick={onOpenOrderDrawer}
              aria-label={`View quick order (${totalOrderCount} items)`}
            >
              <ShoppingBag size={15} />
              <span>Order ({totalOrderCount})</span>
            </button>
          )}

          <a
            href={buildWhatsAppUrl(`Hi ${CAFE_CONFIG.name}! I'd like to reserve a table or place an order.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <WhatsAppIcon />
            <span>WhatsApp Us</span>
          </a>

          <button
            type="button"
            className={`menu-toggle ${mobileOpen ? 'open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer open">
          <a href="#menu" className="mobile-link" onClick={closeMobile}>
            Menu Preview
          </a>
          <a href="#gallery" className="mobile-link" onClick={closeMobile}>
            Food &amp; Space Gallery
          </a>
          <a href="#craft" className="mobile-link" onClick={closeMobile}>
            Our Craft
          </a>
          <a href="#location" className="mobile-link" onClick={closeMobile}>
            Location &amp; Hours
          </a>
          <a
            href={buildWhatsAppUrl(`Hi ${CAFE_CONFIG.name}! I'd like to inquire about a table or takeaway.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            onClick={closeMobile}
          >
            <WhatsAppIcon />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
