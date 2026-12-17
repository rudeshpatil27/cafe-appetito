import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAFE_CONFIG, GALLERY_ITEMS } from '../data/cafeData';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () =>
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length));

  const showNext = () =>
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const currentItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Atmosphere &amp; Plates</span>
            <h2 className="section-title">Inside {CAFE_CONFIG.name}</h2>
          </div>
          <p className="section-desc">
            Warm amber lighting, velvet-textured pours, and plates crafted for unhurried conversations. Click any photo to view closer.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => {
            const layoutClass =
              item.layout === 'tall'
                ? 'gallery-item--tall'
                : item.layout === 'wide'
                  ? 'gallery-item--wide'
                  : '';

            return (
              <figure
                key={item.id}
                className={`gallery-item ${layoutClass}`}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-label={`View ${item.title}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption className="gallery-caption">
                  <span className="caption-tag">{item.tag}</span>
                  <strong>{item.title}</strong>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {currentItem && (
        <div
          className="lightbox open"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Image Preview"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close preview"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>

          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={currentItem.src} alt={currentItem.alt} />
            <figcaption>{currentItem.title}</figcaption>
          </figure>

          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
