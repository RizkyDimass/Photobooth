export interface BackgroundOption {
  id: string;
  name: string;
  type: 'color' | 'pattern';
  value: string; // Hex color or SVG pattern data URL
  previewBg: string;
}

// Generate cute SVG background pattern Data URLs
function generatePolkaDotPattern(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><rect width="20" height="20" fill="#FBE8EF"/><circle cx="5" cy="5" r="2.5" fill="#F4C7D7" opacity="0.7"/><circle cx="15" cy="15" r="2.5" fill="#F4C7D7" opacity="0.7"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function generateGinghamPattern(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30"><rect width="30" height="30" fill="#FFF9F5"/><rect width="15" height="15" fill="#FBE8EF" opacity="0.6"/><rect x="15" y="15" width="15" height="15" fill="#FBE8EF" opacity="0.6"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function generateHeartPattern(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="#FDF3F7"/><path d="M8 12.35l-.97-.88C3.6 8.7 1.33 6.64 1.33 4.1 1.33 2.03 2.95.4 5 .4c1.16 0 2.27.54 3 1.39C8.73.94 9.84.4 11 .4c2.05 0 3.67 1.63 3.67 3.7 0 2.54-2.27 4.6-5.7 7.37L8 12.35z" fill="#D99AAA" opacity="0.3" transform="scale(0.8)"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const RECOMMENDED_BACKGROUNDS: BackgroundOption[] = [
  {
    id: 'bg-warm-ivory',
    name: 'Warm Ivory',
    type: 'color',
    value: '#FFF9F5',
    previewBg: '#FFF9F5',
  },
  {
    id: 'bg-soft-blush',
    name: 'Soft Blush',
    type: 'color',
    value: '#FBE8EF',
    previewBg: '#FBE8EF',
  },
  {
    id: 'bg-dusty-rose',
    name: 'Dusty Rose',
    type: 'color',
    value: '#F4C7D7',
    previewBg: '#F4C7D7',
  },
  {
    id: 'bg-baby-blue',
    name: 'Baby Blue',
    type: 'color',
    value: '#EBF3FF',
    previewBg: '#EBF3FF',
  },
  {
    id: 'bg-pastel-yellow',
    name: 'Butter Yellow',
    type: 'color',
    value: '#FFF8E7',
    previewBg: '#FFF8E7',
  },
  {
    id: 'bg-vintage-cream',
    name: 'Vintage Cream',
    type: 'color',
    value: '#F5EBE6',
    previewBg: '#F5EBE6',
  },
  {
    id: 'bg-[#FFF9F5]-dots',
    name: 'Polka Dots',
    type: 'pattern',
    value: generatePolkaDotPattern(),
    previewBg: '#FBE8EF',
  },
  {
    id: 'bg-[#FFF9F5]-gingham',
    name: 'Cute Gingham',
    type: 'pattern',
    value: generateGinghamPattern(),
    previewBg: '#FFF9F5',
  },
  {
    id: 'bg-[#FFF9F5]-hearts',
    name: 'Sweet Hearts',
    type: 'pattern',
    value: generateHeartPattern(),
    previewBg: '#FDF3F7',
  },
];
