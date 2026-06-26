import type { Promotion } from '../types';

export const PROMOTIONS: Promotion[] = [
  {
    id: 1,
    title: 'Summer Security Sale',
    description: 'Get premium CCTV packages at unbeatable prices. Protect your home or business this summer with our top-rated surveillance systems.',
    badge: 'HOT DEAL',
    discount: 'Up to 30% OFF',
    link: '/products',
    gradient: 'from-blue-600 via-blue-700 to-indigo-800',
  },
  {
    id: 2,
    title: 'Free Installation',
    description: 'Purchase any Fire Alarm system and get FREE professional installation worth ₱5,000. Limited time offer for commercial properties.',
    badge: 'LIMITED TIME',
    discount: 'FREE INSTALL',
    link: '/products',
    gradient: 'from-emerald-600 via-teal-700 to-cyan-800',
  },
  {
    id: 3,
    title: 'Bundle & Save',
    description: 'Combine CCTV + Burglar Alarm + Fire Detection in one package. Complete security solution with a single provider.',
    badge: 'BEST VALUE',
    discount: 'Save ₱15,000+',
    link: '/contact',
    gradient: 'from-orange-500 via-red-600 to-rose-700',
  },
  {
    id: 4,
    title: 'New Customer Promo',
    description: 'First-time customers get a FREE site assessment and quotation. Use code AA2000 at checkout for 20% off your first order.',
    badge: 'NEW CUSTOMER',
    discount: '20% OFF',
    link: '/redeem',
    gradient: 'from-violet-600 via-purple-700 to-fuchsia-800',
  },
];
