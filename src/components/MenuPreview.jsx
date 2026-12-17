import React, { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { CAFE_CONFIG, MENU_CATEGORIES, MENU_ITEMS, buildWhatsAppUrl } from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

export default function MenuPreview({ orderItems, onAddItem }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [justAddedId, setJustAddedId] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleAdd = (item) => {
    onAddItem(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 900);
  };

  return (
    <section className="section menu-section" id="menu">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Curated Tasting Preview</span>
            <h2 className="section-title">Signature Menu</h2>
          </div>
          <p className="section-desc">
            A glimpse of our guest favorites. Tap <strong>+ Add</strong> to build a quick WhatsApp pickup order, or message us directly.
          </p>
        </div>

        <div className="menu-controls" role="tablist" aria-label="Menu Categories">
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => {
            const qty = orderItems[item.id]?.qty || 0;
            const added = justAddedId === item.id;

            return (
              <article key={item.id} className="menu-card">
                <div className="menu-card-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="menu-tag">{item.tag}</span>
                </div>

                <div className="menu-card-body">
                  <div className="menu-card-top">
                    <h3 className="menu-item-name">{item.name}</h3>
                    <span className="menu-item-price">
                      {CAFE_CONFIG.currency}
                      {item.price}
                    </span>
                  </div>

                  <p className="menu-item-desc">{item.description}</p>

                  <div className="menu-card-footer">
                    <span className="menu-dietary">{item.dietary}</span>

                    <div className="menu-card-actions">
                      <button
                        type="button"
                        className={`add-item-btn ${added ? 'is-added' : ''}`}
                        onClick={() => handleAdd(item)}
                      >
                        {added ? <Check size={14} /> : <Plus size={14} />}
                        <span>{qty > 0 ? `Add (${qty})` : 'Add to Order'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="menu-footer-cta">
          <p>Want our full seasonal menu or custom takeaway platter?</p>
          <a
            href={buildWhatsAppUrl(`Hi ${CAFE_CONFIG.name}! Could you send me today's full menu and specials?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <WhatsAppIcon />
            <span>Request Full Menu on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
