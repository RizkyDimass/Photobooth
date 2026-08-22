// Helper to build transparent PNG frame SVG Data URLs for photobooth frame overlays

export interface FrameDesignProps {
  id: string;
  name: string;
  category: any;
  mainColor: string;
  borderColor: string;
  accentColor: string;
  bgFill: string;
  decorType: 'bows' | 'hearts' | 'cherries' | 'lace' | 'pearls' | 'ballet';
  brandText?: string;
  subText?: string;
}

export function generateFrameSvg(props: FrameDesignProps, width = 600, height = 1400): string {
  const photoW = width - 80;
  const photoH = 340;
  const photoX = 40;
  
  // Photo slot Y positions for 3 photos in a vertical photobooth strip
  const photoY1 = 80;
  const photoY2 = 450;
  const photoY3 = 820;

  let decorContent = '';

  if (props.decorType === 'bows') {
    decorContent = `
      <!-- Bow at top center -->
      <g transform="translate(${width/2 - 25}, 20)">
        <path d="M 25 20 C 10 5, 0 15, 10 25 C 20 35, 25 25, 25 25 C 25 25, 30 35, 40 25 C 50 15, 40 5, 25 20 Z" fill="${props.accentColor}" />
        <circle cx="25" cy="22" r="4" fill="${props.borderColor}" />
        <path d="M 22 25 L 12 40 M 28 25 L 38 40" stroke="${props.accentColor}" stroke-width="3" stroke-linecap="round" />
      </g>
      <!-- Tiny bows on corners -->
      <g transform="translate(15, 30) scale(0.6)">
        <path d="M 25 20 C 10 5, 0 15, 10 25 C 20 35, 25 25, 25 25 C 25 25, 30 35, 40 25 C 50 15, 40 5, 25 20 Z" fill="${props.accentColor}" />
      </g>
      <g transform="translate(${width - 45}, 30) scale(0.6)">
        <path d="M 25 20 C 10 5, 0 15, 10 25 C 20 35, 25 25, 25 25 C 25 25, 30 35, 40 25 C 50 15, 40 5, 25 20 Z" fill="${props.accentColor}" />
      </g>
    `;
  } else if (props.decorType === 'hearts') {
    decorContent = `
      <g transform="translate(${width/2 - 15}, 25) scale(1.2)">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="${props.accentColor}" />
      </g>
      <g transform="translate(20, 1180) scale(0.8)">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="${props.borderColor}" />
      </g>
      <g transform="translate(${width - 40}, 1180) scale(0.8)">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="${props.borderColor}" />
      </g>
    `;
  } else if (props.decorType === 'cherries') {
    decorContent = `
      <g transform="translate(${width/2 - 20}, 20)">
        <circle cx="12" cy="30" r="8" fill="#D99AAA" />
        <circle cx="28" cy="28" r="8" fill="#B96F83" />
        <path d="M 12 22 Q 20 5 22 3 M 28 20 Q 22 5 22 3" stroke="#542B38" stroke-width="2" fill="none" />
        <path d="M 22 3 C 28 0, 32 8, 22 3 Z" fill="#9B5165" />
      </g>
    `;
  } else if (props.decorType === 'lace') {
    decorContent = `
      <path d="M 0 0 Q 15 15 30 0 Q 45 15 60 0 Q 75 15 90 0 Q 105 15 120 0 Q 135 15 150 0 Q 165 15 180 0 Q 195 15 210 0 Q 225 15 240 0 Q 255 15 270 0 Q 285 15 300 0 Q 315 15 330 0 Q 345 15 360 0 Q 375 15 390 0 Q 405 15 420 0 Q 435 15 450 0 Q 465 15 480 0 Q 495 15 510 0 Q 525 15 540 0 Q 555 15 570 0 Q 585 15 600 0" fill="none" stroke="${props.accentColor}" stroke-width="3" stroke-dasharray="3,3" />
    `;
  } else if (props.decorType === 'pearls') {
    decorContent = `
      <g fill="#FFF9F5" stroke="${props.borderColor}" stroke-width="1.5">
        <circle cx="50" cy="40" r="6" />
        <circle cx="${width/2}" cy="30" r="7" />
        <circle cx="${width - 50}" cy="40" r="6" />
      </g>
    `;
  } else {
    decorContent = `
      <g transform="translate(${width/2 - 15}, 20)">
        <path d="M 15 0 C 0 15, 30 25, 15 40 M 15 0 C 30 15, 0 25, 15 40" stroke="${props.accentColor}" stroke-width="2" fill="none" />
      </g>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      <defs>
        <mask id="cutout-mask-${props.id}">
          <!-- Full white rectangle -->
          <rect width="${width}" height="${height}" fill="white" />
          <!-- Cut out 3 transparent windows for photos -->
          <rect x="${photoX}" y="${photoY1}" width="${photoW}" height="${photoH}" rx="8" ry="8" fill="black" />
          <rect x="${photoX}" y="${photoY2}" width="${photoW}" height="${photoH}" rx="8" ry="8" fill="black" />
          <rect x="${photoX}" y="${photoY3}" width="${photoW}" height="${photoH}" rx="8" ry="8" fill="black" />
        </mask>
      </defs>

      <!-- Main Frame Base with Photo Cutouts -->
      <rect width="${width}" height="${height}" fill="${props.bgFill}" mask="url(#cutout-mask-${props.id})" />

      <!-- Photo Slot Borders -->
      <rect x="${photoX}" y="${photoY1}" width="${photoW}" height="${photoH}" rx="8" ry="8" fill="none" stroke="${props.borderColor}" stroke-width="3" />
      <rect x="${photoX}" y="${photoY2}" width="${photoW}" height="${photoH}" rx="8" ry="8" fill="none" stroke="${props.borderColor}" stroke-width="3" />
      <rect x="${photoX}" y="${photoY3}" width="${photoW}" height="${photoH}" rx="8" ry="8" fill="none" stroke="${props.borderColor}" stroke-width="3" />

      <!-- Outer Decorative Border -->
      <rect x="15" y="15" width="${width - 30}" height="${height - 30}" rx="12" ry="12" fill="none" stroke="${props.borderColor}" stroke-width="2" stroke-dasharray="8, 6" />

      <!-- Decorative Content (Bows, Hearts, etc.) -->
      ${decorContent}

      <!-- Bottom Brand Footer on Frame -->
      <text x="${width/2}" y="${height - 100}" font-family="'Cormorant Garamond', 'Playfair Display', serif" font-size="26" font-weight="600" fill="${props.mainColor}" text-anchor="middle" letter-spacing="4">
        ${props.brandText || 'PETITE PHOTO'}
      </text>
      <text x="${width/2}" y="${height - 68}" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="400" fill="${props.accentColor}" text-anchor="middle" letter-spacing="2">
        ${props.subText || 'A LITTLE PHOTO MOMENT ♡'}
      </text>
      <text x="${width/2}" y="${height - 42}" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="300" fill="${props.mainColor}" opacity="0.6" text-anchor="middle" letter-spacing="1">
        2026.08.22 • STUDIO MEMORY
      </text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
