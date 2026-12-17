export const CAFE_CONFIG = {
  name: 'Cafe Appeatito',
  shortName: 'Cafe Appeatito',
  tagline: 'Coffee & Artisan Kitchen',
  whatsappNumber: '919820012345', // Replace with client's WhatsApp number (country code + digits, no + or spaces)
  phoneDisplay: '+91 98200 12345',
  address: '14 Crescent Lane, Bandra West, Mumbai 400050',
  neighborhoodNote: '2 min walk from Carter Promenade',
  mapsUrl: 'https://maps.google.com/?q=Bandra+West+Mumbai',
  currency: '₹',
  hours: [
    { days: 'Mon – Thu', time: '8:00 AM – 11:00 PM' },
    { days: 'Fri – Sun', time: '8:00 AM – 12:30 AM' },
  ],
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Signatures' },
  { id: 'coffee', label: 'Specialty Coffee' },
  { id: 'bakery', label: 'Artisan Bakery' },
  { id: 'kitchen', label: 'All-Day Kitchen' },
];

export const MENU_ITEMS = [
  {
    id: 'cardamom-oat-latte',
    category: 'coffee',
    name: 'Appeatito Cardamom Oat Latte',
    price: 290,
    tag: 'House Favorite',
    dietary: 'Vegan • Hot / Iced',
    description:
      'Double-shot single-origin espresso velvety-steamed with crushed green cardamom, Madagascar vanilla, and toasted oat milk.',
    image: '/assets/latte-pour.jpg',
  },
  {
    id: 'lavender-espresso-tonic',
    category: 'coffee',
    name: 'Twilight Espresso Tonic',
    price: 310,
    tag: 'Signature Cold',
    dietary: 'Refreshing • Botanical',
    description:
      'Bright Ethiopian cold-extracted espresso layered over botanical tonic, wildflower lavender syrup, and expressed orange peel.',
    image: '/assets/latte-pour.jpg',
  },
  {
    id: 'almond-croissant',
    category: 'bakery',
    name: 'Twice-Baked Almond Croissant',
    price: 260,
    tag: 'Baked Fresh',
    dietary: 'Vegetarian • Cultured Butter',
    description:
      '36-hour fermented French butter pastry filled with roasted almond frangipane, crowned with toasted flaked almonds.',
    image: '/assets/pastry-croissant.jpg',
  },
  {
    id: 'pistachio-danish',
    category: 'bakery',
    name: 'Pistachio & Berry Crown Danish',
    price: 285,
    tag: "Chef's Pick",
    dietary: 'Vegetarian • Crisp Laminated',
    description:
      'Shatteringly flaky laminated dough swirled with Sicilian pistachio cream, tart raspberries, and rosewater glaze.',
    image: '/assets/pastry-croissant.jpg',
  },
  {
    id: 'avocado-poached-tartine',
    category: 'kitchen',
    name: 'Chili-Crisp Avocado Tartine',
    price: 420,
    tag: 'All-Day Brunch',
    dietary: 'High Protein • Sourdough',
    description:
      'Charred country sourdough topped with smashed Hass avocado, soft-poached farm egg, heirloom tomatoes, and house chili crisp.',
    image: '/assets/truffle-toast.jpg',
  },
  {
    id: 'burrata-fig-toast',
    category: 'kitchen',
    name: 'Burrata, Fig & Honey Bruschetta',
    price: 460,
    tag: 'Evening Special',
    dietary: 'Vegetarian • Artisanal',
    description:
      'Creamy artisanal burrata on toasted walnut levain finished with black mission figs, wildflower honey, and aged balsamic.',
    image: '/assets/hero-feast.jpg',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'spread',
    src: '/assets/hero-feast.jpg',
    tag: 'Table Spread',
    title: 'Shared Evening Pairings',
    alt: 'Cafe Appeatito signature table spread with coffee, croissants, and fig burrata toast',
    layout: 'wide',
  },
  {
    id: 'coffee',
    src: '/assets/latte-pour.jpg',
    tag: 'Roastery Bar',
    title: 'Signature Brews & Tonics',
    alt: 'Signature iced lavender espresso tonic and spiced cardamom oat latte',
    layout: 'standard',
  },
  {
    id: 'bakery',
    src: '/assets/pastry-croissant.jpg',
    tag: 'Bakery',
    title: 'Laminated Pastries Daily',
    alt: 'Freshly baked almond croissant, pistachio raspberry danish, and pain au chocolat',
    layout: 'standard',
  },
  {
    id: 'kitchen',
    src: '/assets/truffle-toast.jpg',
    tag: 'Kitchen',
    title: 'All-Day Sourdough Tartines',
    alt: 'Sourdough avocado and soft poached egg tartine with chili crisp oil and microgreens',
    layout: 'wide',
  },
];

export function buildWhatsAppUrl(message) {
  const cleanPhone = CAFE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
