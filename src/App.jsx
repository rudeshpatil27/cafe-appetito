import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuPreview from './components/MenuPreview';
import Gallery from './components/Gallery';
import CraftSection from './components/CraftSection';
import LocationSection from './components/LocationSection';
import OrderDrawer from './components/OrderDrawer';
import Footer from './components/Footer';
import { WhatsAppIcon } from './components/Icons';
import { CAFE_CONFIG, buildWhatsAppUrl } from './data/cafeData';

export default function App() {
  const [orderItems, setOrderItems] = useState({});
  const [drawerOpen, setDrawerOpen] = useState(false);

  const totalOrderCount = useMemo(
    () => Object.values(orderItems).reduce((sum, entry) => sum + entry.qty, 0),
    [orderItems]
  );

  const handleAddItem = (item) => {
    setOrderItems((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
  };

  const handleUpdateQty = (itemId, nextQty) => {
    setOrderItems((prev) => {
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return {
        ...prev,
        [itemId]: {
          ...prev[itemId],
          qty: nextQty,
        },
      };
    });
  };

  const handleClearOrder = () => setOrderItems({});

  return (
    <>
      <Navbar
        totalOrderCount={totalOrderCount}
        onOpenOrderDrawer={() => setDrawerOpen(true)}
      />

      <main>
        <Hero />
        <MenuPreview orderItems={orderItems} onAddItem={handleAddItem} />
        <Gallery />
        <CraftSection />
        <LocationSection />
      </main>

      <Footer />

      {totalOrderCount > 0 ? (
        <button
          type="button"
          className="floating-wa floating-wa--order"
          onClick={() => setDrawerOpen(true)}
          aria-label={`Open order drawer (${totalOrderCount} items)`}
        >
          <WhatsAppIcon />
          <span className="floating-wa-label">
            Send Order ({totalOrderCount})
          </span>
        </button>
      ) : (
        <a
          href={buildWhatsAppUrl(`Hi ${CAFE_CONFIG.name}! I saw your website and would love to inquire.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-wa"
          aria-label={`Chat with ${CAFE_CONFIG.name} on WhatsApp`}
        >
          <WhatsAppIcon />
          <span className="floating-wa-label">Order / Reserve</span>
        </a>
      )}

      <OrderDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        orderItems={orderItems}
        onUpdateQty={handleUpdateQty}
        onClearOrder={handleClearOrder}
      />
    </>
  );
}
