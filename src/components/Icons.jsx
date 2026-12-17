import React from 'react';
import { CAFE_CONFIG } from '../data/cafeData';

export function BrandLogo({ href = '#hero' }) {
  return (
    <a href={href} className="brand" aria-label={`${CAFE_CONFIG.name} Home`}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="22" r="20.5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="22" cy="22" r="17.5" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.8" />
          <path
            d="M14.5 21.5H27.5V26.2C27.5 29.8 24.6 32.5 21 32.5C17.4 32.5 14.5 29.8 14.5 26.2V21.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M27.5 22.8H29.6C31.2 22.8 32.4 24 32.4 25.5C32.4 27 31.2 28.2 29.6 28.2H27.3"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          <path
            d="M13 34.5H29"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M17.8 18.2C17.2 16.4 18.6 15.2 18 13.4M21.2 18.2C20.6 16.1 22.2 14.8 21.5 12.6M24.6 18.2C24 16.4 25.4 15.2 24.8 13.4"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">{CAFE_CONFIG.shortName}</span>
        <span className="brand-sub">{CAFE_CONFIG.tagline}</span>
      </span>
    </a>
  );
}

export function WhatsAppIcon({ className = '' }) {
  return (
    <span className={`wa-icon ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.03 2C6.5 2 2.02 6.48 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2Zm5.84 14.12c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.36-5.14-4.56-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.61.86 2.11.94 2.26.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.18 1.43Z" />
      </svg>
    </span>
  );
}
