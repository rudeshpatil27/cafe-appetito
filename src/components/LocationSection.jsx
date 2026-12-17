import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

export default function LocationSection() {
  return (
    <section className="section location-section" id="location">
      <div className="container">
        <div className="location-grid">
          <div className="location-card">
            <span className="eyebrow">Visit &amp; Connect</span>
            <h2 className="section-title">Find {CAFE_CONFIG.name}</h2>
            <p className="location-intro">
              Drop by for a quiet cup, book an evening table for friends, or message us directly on WhatsApp for instant pickup orders.
            </p>

            <div className="info-list">
              <div className="info-item">
                <div className="info-icon" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="info-label">Address</span>
                  <strong className="info-value">{CAFE_CONFIG.address}</strong>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon" aria-hidden="true">
                  <Clock size={20} />
                </div>
                <div>
                  <span className="info-label">Opening Hours</span>
                  <strong className="info-value">
                    {CAFE_CONFIG.hours[0].days}: {CAFE_CONFIG.hours[0].time}
                  </strong>
                  <span className="info-sub">
                    {CAFE_CONFIG.hours[1].days}: {CAFE_CONFIG.hours[1].time}
                  </span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="info-label">Phone &amp; WhatsApp</span>
                  <strong className="info-value">{CAFE_CONFIG.phoneDisplay}</strong>
                </div>
              </div>
            </div>

            <div className="location-actions">
              <a
                href={buildWhatsAppUrl(`Hi ${CAFE_CONFIG.name}! I'd like to book a table or place an order.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <WhatsAppIcon />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={CAFE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-lg"
              >
                <span>Open Google Maps</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          <div className="map-frame-wrap">
            <div className="map-visual-card">
              <div className="map-grid-bg" aria-hidden="true" />
              <div className="map-roads" aria-hidden="true">
                <span className="road road-1" />
                <span className="road road-2" />
                <span className="road road-3" />
                <span className="road-label label-1">Crescent Lane</span>
                <span className="road-label label-2">Pali Hill Rd</span>
              </div>

              <div className="map-pin">
                <span className="pin-pulse" />
                <span className="pin-dot" />
                <div className="pin-tooltip">
                  <strong>{CAFE_CONFIG.name}</strong>
                  <span>{CAFE_CONFIG.neighborhoodNote}</span>
                </div>
              </div>

              <div className="map-overlay-bar">
                <div>
                  <span className="map-status">Open Tonight</span>
                  <strong>Valet &amp; Outdoor Courtyard Seating</strong>
                </div>
                <a
                  href={CAFE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-go-btn"
                >
                  Directions ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
