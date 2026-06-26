import type { Brand } from '../types';

// Inline SVG logos as data URIs — replace with actual brand logo URLs when available
const makeLogo = (text: string, color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60"><rect width="200" height="60" rx="8" fill="${color}10"/><text x="100" y="38" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="18" fill="${color}">${text}</text></svg>`
  )}`;

export const BRANDS: Brand[] = [
  { id: 1, name: 'Hikvision', logo: makeLogo('HIKVISION', '#c21f2e') },
  { id: 2, name: 'Dahua', logo: makeLogo('DAHUA', '#1a5dab') },
  { id: 3, name: 'Bosch', logo: makeLogo('BOSCH', '#e2001a') },
  { id: 4, name: 'Honeywell', logo: makeLogo('HONEYWELL', '#d42e12') },
  { id: 5, name: 'DSC', logo: makeLogo('DSC', '#003087') },
  { id: 6, name: 'Axis', logo: makeLogo('AXIS', '#ffc20e') },
  { id: 7, name: 'Samsung', logo: makeLogo('SAMSUNG', '#1428a0') },
  { id: 8, name: 'Panasonic', logo: makeLogo('PANASONIC', '#0f58a8') },
  { id: 9, name: 'Notifier', logo: makeLogo('NOTIFIER', '#c8102e') },
  { id: 10, name: 'ZKTeco', logo: makeLogo('ZKTeco', '#00a651') },
];
