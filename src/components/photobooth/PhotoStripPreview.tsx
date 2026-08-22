import React from 'react';
import type { Frame, FilterId } from '../../types';
import { PHOTO_FILTERS } from '../../data/filters';
import { BowDecoration } from '../common/BowDecoration';

interface PhotoStripPreviewProps {
  photos: (string | null)[];
  frame: Frame | null;
  filter?: FilterId;
  bgColor?: string;
  bgImage?: string | null;
  rotation?: string;
  className?: string;
  showDetails?: boolean;
}

// 3 Photo Slot coordinates matching the transparent SVG frame cutouts (in percentages)
const SLOT_STYLES: React.CSSProperties[] = [
  { top: '5.71%', left: '6.67%', width: '86.67%', height: '24.29%' },
  { top: '32.14%', left: '6.67%', width: '86.67%', height: '24.29%' },
  { top: '58.57%', left: '6.67%', width: '86.67%', height: '24.29%' },
];

export const PhotoStripPreview: React.FC<PhotoStripPreviewProps> = ({
  photos,
  frame,
  filter = 'original',
  bgColor,
  bgImage = null,
  rotation = 'rotate-0',
  className = '',
}) => {
  const currentFilter = PHOTO_FILTERS.find((f) => f.id === filter) || PHOTO_FILTERS[0];
  const effectiveBgColor = bgColor || frame?.bgColor || '#FFF9F5';

  // Placeholder photos if user hasn't taken photos yet
  const displayPhotos = photos.map((p, idx) => {
    if (p) return p;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#FBE8EF" />
        <circle cx="200" cy="130" r="40" fill="#F4C7D7" opacity="0.6" />
        <text x="200" y="140" font-family="serif" font-size="28" fill="#542B38" text-anchor="middle">🎀 0${idx + 1}</text>
        <text x="200" y="210" font-family="sans-serif" font-size="14" fill="#B96F83" text-anchor="middle">PHOTO SLOT</text>
      </svg>
    `)}`;
  });

  return (
    <div
      className={`relative paper-texture photo-strip-shadow rounded-2xl w-[220px] sm:w-[250px] aspect-[600/1400] max-w-full border border-[#F4C7D7]/60 overflow-hidden transition-all duration-500 hover:scale-[1.02] ${rotation} ${className}`}
      style={{
        backgroundColor: effectiveBgColor,
        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
        backgroundSize: 'cover',
      }}
    >
      {/* 1. Render 3 Photo Slots placed at exact frame cutout percentages */}
      {SLOT_STYLES.map((slotStyle, idx) => {
        const photoSrc = displayPhotos[idx];
        return (
          <div
            key={idx}
            className="absolute rounded-lg overflow-hidden bg-[#FFF9F5] border border-[#D99AAA]/40 shadow-inner flex items-center justify-center"
            style={slotStyle}
          >
            <img
              src={photoSrc}
              alt={`Capture ${idx + 1}`}
              className="w-full h-full object-cover transition-all duration-300"
              style={{
                filter: currentFilter.cssFilter !== 'none' ? currentFilter.cssFilter : undefined,
              }}
            />
            {/* Soft filter color tint layer */}
            {currentFilter.tintColor && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ backgroundColor: currentFilter.tintColor }}
              />
            )}
            {/* Slot index badge if photo not captured */}
            {!photos[idx] && (
              <div className="absolute top-2 left-2 bg-[#FFFFFF]/80 backdrop-blur-xs px-2 py-0.5 rounded-full text-[9px] font-sans font-bold text-[#542B38]">
                Pose 0{idx + 1}
              </div>
            )}
          </div>
        );
      })}

      {/* 2. Transparent PNG Frame Overlay Image Layer */}
      {frame?.imageUrl && (
        <img
          src={frame.imageUrl}
          alt={frame.name}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-20"
        />
      )}

      {/* 3. Header details stamp fallback if no frame text */}
      {!frame?.imageUrl && (
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-30 pointer-events-none">
          <div className="flex items-center gap-1">
            <BowDecoration size={12} color="#542B38" />
            <span className="font-serif text-[10px] font-bold text-[#542B38] tracking-widest uppercase">
              PETITE PHOTO
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
