import React from 'react';
import { CAFE_CONFIG } from '../data/cafeData';
import { BrandLogo } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <BrandLogo />
          <p className="footer-tagline">Specialty coffee, laminated pastries &amp; nocturnal warmth.</p>
        </div>

        <div className="footer-links">
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#craft">Our Craft</a>
          <a href="#location">Visit Us</a>
        </div>

        <p className="footer-note">
          React Demo Preview for <strong>{CAFE_CONFIG.name}</strong> • Crafted for Client Presentation
        </p>
      </div>
    </footer>
  );
}
