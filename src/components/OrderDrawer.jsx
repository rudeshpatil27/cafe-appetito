import React, { useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { CAFE_CONFIG, buildWhatsAppUrl } from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

export default function OrderDrawer({
  isOpen,
  onClose,
  orderItems,
  onUpdateQty,
  onClearOrder,
}) {
  const [guestName, setGuestName] = useState('');
  const [orderType, setOrderType] = useState('Takeaway Pickup');

  if (!isOpen) return null;

  const entries = Object.values(orderItems);
  const subtotal = entries.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);

  const compileOrderMessage = () => {
    const lines = entries.map(
      (entry) =>
        `• ${entry.qty}x ${entry.item.name} (${CAFE_CONFIG.currency}${entry.item.price * entry.qty})`
    );

    const header = guestName.trim()
      ? `Hi ${CAFE_CONFIG.name}! My name is ${guestName.trim()}.`
      : `Hi ${CAFE_CONFIG.name}!`;

    return [
      header,
      `Order Type: ${orderType}`,
      '',
      ...lines,
      '',
      `Estimated Total: ${CAFE_CONFIG.currency}${subtotal}`,
    ].join('\n');
  };

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label="WhatsApp Order Builder" onClick={onClose}>
      <aside className="order-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <span className="eyebrow">Instant Pickup / Table</span>
            <h3>Your WhatsApp Order</h3>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close order drawer">
            <X size={20} />
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="drawer-empty">
            <p>No items selected yet. Add coffee, pastries, or plates from the Signature Menu to send an instant WhatsApp order.</p>
            <a href="#menu" className="btn btn-primary" onClick={onClose}>
              Browse Menu
            </a>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {entries.map(({ item, qty }) => (
                <div key={item.id} className="drawer-item">
                  <img src={item.image} alt={item.name} />
                  <div className="drawer-item-info">
                    <strong>{item.name}</strong>
                    <span>
                      {CAFE_CONFIG.currency}
                      {item.price * qty}
                    </span>
                  </div>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, qty - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, qty + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-form">
              <label className="drawer-field">
                <span>Your Name (Optional)</span>
                <input
                  type="text"
                  placeholder="e.g. Aarav"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </label>

              <div className="drawer-type-toggle">
                {['Takeaway Pickup', 'Dine-In Table'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={orderType === type ? 'active' : ''}
                    onClick={() => setOrderType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Estimated Total</span>
                <strong>
                  {CAFE_CONFIG.currency}
                  {subtotal}
                </strong>
              </div>

              <div className="drawer-actions">
                <a
                  href={buildWhatsAppUrl(compileOrderMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg drawer-send-btn"
                >
                  <WhatsAppIcon />
                  <span>Send Order on WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="drawer-clear-btn"
                  onClick={onClearOrder}
                  aria-label="Clear all items"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
