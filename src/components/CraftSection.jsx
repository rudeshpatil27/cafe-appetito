import React from 'react';
import { CAFE_CONFIG } from '../data/cafeData';

export default function CraftSection() {
  return (
    <section className="section craft-section" id="craft">
      <div className="container">
        <div className="craft-panel">
          <div className="craft-copy">
            <span className="eyebrow">The {CAFE_CONFIG.name} Experience</span>
            <h2 className="section-title">Crafted for Late-Night Coffee Lovers</h2>
            <p>
              Whether you're stopping in for a morning almond croissant, working quietly beside our olive-tree courtyard, or unwinding over affogato after dinner, {CAFE_CONFIG.name} blends specialty coffee culture with warm hospitality.
            </p>
            <ul className="craft-pillars">
              <li>
                <strong>100% Arabica Micro-Lots</strong>
                <span>Medium-dark and light seasonal roasts dialed in daily.</span>
              </li>
              <li>
                <strong>Cultured Butter Pastry</strong>
                <span>36-hour fermented doughs baked crisp every morning &amp; dusk.</span>
              </li>
              <li>
                <strong>Fast WhatsApp Pre-Order</strong>
                <span>Skip the wait — message us for pickup or cozy booth reservations.</span>
              </li>
            </ul>
          </div>

          <div className="craft-visual">
            <img
              src="/assets/latte-pour.jpg"
              alt={`Close-up of ${CAFE_CONFIG.name} signature coffee drinks`}
              loading="lazy"
            />
            <div className="craft-quote">
              “Best late-evening coffee spot in town — the cardamom latte and warm croissants feel like magic.”
              <span>— Local Guest Review</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
