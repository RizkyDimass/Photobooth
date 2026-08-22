// Helper to build transparent PNG frame SVG Data URLs for photobooth frame overlays

export interface FrameDesignProps {
  id: string;
  name: string;
  category: any;
  mainColor: string;
  borderColor: string;
  accentColor: string;
  bgFill: string;
  decorType: 'bows' | 'hearts' | 'cherries' | 'lace' | 'pearls' | 'ballet' | 'flowers' | 'bunnies' | 'stars' | 'y2k_sparkle' | 'ribbon_bow' | 'angel';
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

  if (props.decorType === 'flowers') {
    // 🌸 Cute Daisy Flowers & Leaf Vines
    decorContent = `
      <!-- Daisy 1 Top Left -->
      <g transform="translate(30, 25) scale(0.9)">
        <circle cx="20" cy="20" r="14" fill="#FFFFFF" stroke="${props.borderColor}" stroke-width="1.5" />
        <circle cx="10" cy="10" r="8" fill="#FFFFFF" />
        <circle cx="30" cy="10" r="8" fill="#FFFFFF" />
        <circle cx="10" cy="30" r="8" fill="#FFFFFF" />
        <circle cx="30" cy="30" r="8" fill="#FFFFFF" />
        <circle cx="20" cy="20" r="7" fill="#FFD166" />
      </g>
      <!-- Daisy 2 Top Right -->
      <g transform="translate(${width - 65}, 25) scale(0.9)">
        <circle cx="20" cy="20" r="14" fill="#FFFFFF" stroke="${props.borderColor}" stroke-width="1.5" />
        <circle cx="10" cy="10" r="8" fill="#FFFFFF" />
        <circle cx="30" cy="10" r="8" fill="#FFFFFF" />
        <circle cx="10" cy="30" r="8" fill="#FFFFFF" />
        <circle cx="30" cy="30" r="8" fill="#FFFFFF" />
        <circle cx="20" cy="20" r="7" fill="#FFD166" />
      </g>
      <!-- Daisy Center Header -->
      <g transform="translate(${width/2 - 20}, 20) scale(1.1)">
        <circle cx="20" cy="20" r="14" fill="#F4C7D7" />
        <circle cx="10" cy="10" r="8" fill="#FFFFFF" />
        <circle cx="30" cy="10" r="8" fill="#FFFFFF" />
        <circle cx="10" cy="30" r="8" fill="#FFFFFF" />
        <circle cx="30" cy="30" r="8" fill="#FFFFFF" />
        <circle cx="20" cy="20" r="7" fill="#FFD166" />
      </g>
      <!-- Floating Petals & Leaves -->
      <path d="M 45 440 C 30 430, 20 460, 45 470 Z" fill="#A7C957" />
      <path d="M ${width - 45} 800 C ${width - 30} 790, ${width - 20} 820, ${width - 45} 830 Z" fill="#A7C957" />
    `;
  } else if (props.decorType === 'bunnies') {
    // 🐰 Fluffy Bunny Ears & Mini Carrots
    decorContent = `
      <!-- Bunny Face Top Center -->
      <g transform="translate(${width/2 - 25}, 15)">
        <!-- Ears -->
        <ellipse cx="12" cy="10" rx="6" ry="18" fill="#FFFFFF" stroke="${props.borderColor}" stroke-width="2" />
        <ellipse cx="12" cy="10" rx="3" ry="12" fill="#F4C7D7" />
        <ellipse cx="38" cy="10" rx="6" ry="18" fill="#FFFFFF" stroke="${props.borderColor}" stroke-width="2" />
        <ellipse cx="38" cy="10" rx="3" ry="12" fill="#F4C7D7" />
        <!-- Head -->
        <circle cx="25" cy="30" r="16" fill="#FFFFFF" stroke="${props.borderColor}" stroke-width="2" />
        <ellipse cx="18" cy="28" rx="2" ry="3" fill="#542B38" />
        <ellipse cx="32" cy="28" rx="2" ry="3" fill="#542B38" />
        <polygon points="25,32 23,30 27,30" fill="#D99AAA" />
        <!-- Blush cheeks -->
        <circle cx="15" cy="32" r="3" fill="#F4C7D7" opacity="0.8" />
        <circle cx="35" cy="32" r="3" fill="#F4C7D7" opacity="0.8" />
      </g>
      <!-- Carrot Left -->
      <g transform="translate(18, 435) rotate(-20) scale(0.9)">
        <polygon points="12,30 5,5 20,5" fill="#FF9F1C" />
        <path d="M 5 5 C 0 -2, 10 -5, 12 5" stroke="#2EC4B6" stroke-width="2" fill="none" />
      </g>
      <!-- Carrot Right -->
      <g transform="translate(${width - 35}, 805) rotate(20) scale(0.9)">
        <polygon points="12,30 5,5 20,5" fill="#FF9F1C" />
        <path d="M 5 5 C 0 -2, 10 -5, 12 5" stroke="#2EC4B6" stroke-width="2" fill="none" />
      </g>
    `;
  } else if (props.decorType === 'stars') {
    // ⭐ Starry Night Sparkles & Moon
    decorContent = `
      <!-- Moon & Sparkles Top Center -->
      <g transform="translate(${width/2 - 20}, 15)">
        <path d="M 20 0 A 15 15 0 1 0 35 25 A 18 18 0 1 1 20 0 Z" fill="#FFE66D" />
      </g>
      <!-- Sparkle Star Left -->
      <g transform="translate(25, 30)">
        <path d="M 12 0 Q 12 12 0 12 Q 12 12 12 24 Q 12 12 24 12 Q 12 12 12 0 Z" fill="#FFE66D" />
      </g>
      <g transform="translate(${width - 45}, 30)">
        <path d="M 12 0 Q 12 12 0 12 Q 12 12 12 24 Q 12 12 24 12 Q 12 12 12 0 Z" fill="#FFE66D" />
      </g>
      <g transform="translate(20, 810)">
        <path d="M 10 0 Q 10 10 0 10 Q 10 10 10 20 Q 10 10 20 10 Q 10 10 10 0 Z" fill="#D99AAA" />
      </g>
      <g transform="translate(${width - 40}, 440)">
        <path d="M 10 0 Q 10 10 0 10 Q 10 10 10 20 Q 10 10 20 10 Q 10 10 10 0 Z" fill="#FFE66D" />
      </g>
    `;
  } else if (props.decorType === 'y2k_sparkle') {
    // 💖 Y2K Hologram Sparkle & Chrome Heart
    decorContent = `
      <g transform="translate(${width/2 - 20}, 20) scale(1.1)">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="${props.accentColor}" stroke="${props.borderColor}" stroke-width="1.5" />
      </g>
      <g transform="translate(20, 25)">
        <line x1="0" y1="15" x2="30" y2="15" stroke="${props.accentColor}" stroke-width="2" />
        <line x1="15" y1="0" x2="15" y2="30" stroke="${props.accentColor}" stroke-width="2" />
      </g>
      <g transform="translate(${width - 45}, 25)">
        <line x1="0" y1="15" x2="30" y2="15" stroke="${props.accentColor}" stroke-width="2" />
        <line x1="15" y1="0" x2="15" y2="30" stroke="${props.accentColor}" stroke-width="2" />
      </g>
    `;
  } else if (props.decorType === 'ribbon_bow') {
    // 🎀 Coquette Ribbon & Bow
    decorContent = `
      <g transform="translate(${width/2 - 30}, 15)">
        <path d="M 30 25 C 10 5, 0 20, 15 30 C 35 40, 30 25, 30 25 C 30 25, 25 40, 45 30 C 60 20, 50 5, 30 25 Z" fill="${props.accentColor}" stroke="${props.borderColor}" stroke-width="1.5" />
        <circle cx="30" cy="27" r="5" fill="${props.mainColor}" />
        <path d="M 26 30 L 10 55 M 34 30 L 50 55" stroke="${props.accentColor}" stroke-width="4" stroke-linecap="round" />
      </g>
    `;
  } else if (props.decorType === 'bows') {
    decorContent = `
      <g transform="translate(${width/2 - 25}, 20)">
        <path d="M 25 20 C 10 5, 0 15, 10 25 C 20 35, 25 25, 25 25 C 25 25, 30 35, 40 25 C 50 15, 40 5, 25 20 Z" fill="${props.accentColor}" />
        <circle cx="25" cy="22" r="4" fill="${props.borderColor}" />
      </g>
    `;
  } else if (props.decorType === 'hearts') {
    decorContent = `
      <g transform="translate(${width/2 - 15}, 25) scale(1.2)">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="${props.accentColor}" />
      </g>
    `;
  } else if (props.decorType === 'cherries') {
    decorContent = `
      <g transform="translate(${width/2 - 20}, 20)">
        <circle cx="12" cy="30" r="9" fill="#E63946" />
        <circle cx="30" cy="27" r="9" fill="#D90429" />
        <path d="M 12 22 Q 22 5 24 3 M 30 18 Q 24 5 24 3" stroke="#2B9348" stroke-width="2.5" fill="none" />
        <path d="M 24 3 C 30 0, 34 8, 24 3 Z" fill="#55A630" />
      </g>
    `;
  } else {
    decorContent = `
      <g transform="translate(${width/2 - 15}, 20)">
        <circle cx="15" cy="15" r="10" fill="${props.accentColor}" />
      </g>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      <defs>
        <mask id="cutout-mask-${props.id}">
          <rect width="${width}" height="${height}" fill="white" />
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

      <!-- Decorative Content (Flowers, Bunnies, Stars, etc.) -->
      ${decorContent}

      <!-- Bottom Brand Footer on Frame -->
      <text x="${width/2}" y="${height - 95}" font-family="'Cormorant Garamond', 'Playfair Display', serif" font-size="28" font-weight="700" fill="${props.mainColor}" text-anchor="middle" letter-spacing="4">
        ${props.brandText || 'MI BOOTH 🎀'}
      </text>
      <text x="${width/2}" y="${height - 65}" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="500" fill="${props.accentColor}" text-anchor="middle" letter-spacing="2">
        ${props.subText || 'CUTE PHOTO MOMENTS ♡'}
      </text>
      <text x="${width/2}" y="${height - 40}" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="400" fill="${props.mainColor}" opacity="0.6" text-anchor="middle" letter-spacing="1">
        2026.08.22 • STUDIO MEMORY
      </text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
