import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-media">
        <img
          src="/assets/hero-feast.jpg"
          alt={`${CAFE_CONFIG.name} artisan spread featuring latte art, warm flaky croissants, and gourmet sourdough tartine under soft evening light`}
          className="hero-img"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Artisan Roastery &amp; Late-Evening Kitchen</span>
          </div>

          <h1 className="hero-title">
            Where Slow Evenings Meet
            <em>Artisanal Flavor</em>
          </h1>

          <p className="hero-subtitle">
            Small-batch espresso, warm laminated viennoiserie, and wood-toasted kitchen plates — crafted fresh daily from sunrise to midnight.
          </p>

          <div className="hero-ctas">
            <a href="#menu" className="btn btn-primary">
              <span>Explore Signature Menu</span>
              <ArrowRight size={17} />
            </a>
            <a
              href={buildWhatsAppUrl(`Hi ${CAFE_CONFIG.name}! I'd like to reserve a cozy table for tonight.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <WhatsAppIcon />
              <span>Book Table via WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="hero-highlights">
          <div className="highlight-card">
            <span className="highlight-label">Single-Origin</span>
            <strong className="highlight-value">Roasted Weekly</strong>
          </div>
          <div className="highlight-card">
            <span className="highlight-label">Fresh Bakery</span>
            <strong className="highlight-value">Baked Every 2 Hrs</strong>
          </div>
          <div className="highlight-card">
            <span className="highlight-label">Open Daily</span>
            <strong className="highlight-value">8:00 AM – 11:30 PM</strong>
          </div>
        </div>
      </div>

      <a href="#menu" className="scroll-cue" aria-label="Scroll to Menu">
        <span>Scroll</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}
