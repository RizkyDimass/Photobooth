import React, { useState, useEffect } from 'react';
import type { GifSettings, FilterId } from '../../types';
import { PHOTO_FILTERS } from '../../data/filters';
import { Sparkles } from 'lucide-react';
import { BowDecoration } from '../common/BowDecoration';

interface GifControlsProps {
  settings: GifSettings;
  onChangeSettings: (newSettings: Partial<GifSettings>) => void;
  gifUrl: string | null;
  photos: (string | null)[];
  filter?: FilterId;
  isProcessing?: boolean;
}

export const GifControls: React.FC<GifControlsProps> = ({
  settings,
  onChangeSettings,
  gifUrl: _gifUrl,
  photos,
  filter = 'original',
  isProcessing: _isProcessing = false,
}) => {
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);

  const currentFilter = PHOTO_FILTERS.find((f) => f.id === filter) || PHOTO_FILTERS[0];
  const validPhotos = photos.filter((p): p is string => Boolean(p));

  // Instant live animation interval player for the 3 photos
  useEffect(() => {
    if (validPhotos.length === 0) return;

    const speedMap: Record<GifSettings['speed'], number> = {
      slow: 800,
      normal: 400,
      fast: 200,
    };
    const intervalMs = speedMap[settings.speed] || 400;

    const interval = setInterval(() => {
      setActiveFrameIdx((prev) => (prev + 1) % validPhotos.length);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [validPhotos.length, settings.speed]);

  const activePhotoSrc = validPhotos[activeFrameIdx] || validPhotos[0];

  return (
    <div className="w-full bg-[#FFFFFF] rounded-3xl p-5 border border-[#F4C7D7] shadow-coquette space-y-5">
      
      {/* Header */}
      <div className="flex items-center gap-2">
        <BowDecoration size={20} color="#542B38" />
        <div>
          <h4 className="font-serif text-lg font-bold text-[#542B38]">
            15s Animated Video / GIF 🎥🎀
          </h4>
          <p className="text-xs text-[#B96F83] font-sans">
            Turn your 3 photo moments into a 15-second animated video memory!
          </p>
        </div>
      </div>

      {/* Speed Selector */}
      <div className="space-y-2">
        <label className="text-xs font-sans font-semibold text-[#542B38] uppercase tracking-wider block">
          Animation Speed
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['slow', 'normal', 'fast'] as const).map((speedOpt) => {
            const isSelected = settings.speed === speedOpt;
            return (
              <button
                key={speedOpt}
                onClick={() => onChangeSettings({ speed: speedOpt })}
                className={`py-2 px-3 rounded-2xl text-xs font-sans font-medium capitalize transition-all ${
                  isSelected
                    ? 'bg-[#542B38] text-[#FFF9F5] shadow-sm'
                    : 'bg-[#FBE8EF] text-[#542B38] hover:bg-[#F4C7D7]'
                }`}
              >
                {speedOpt === 'slow' && '🐢 Slow'}
                {speedOpt === 'normal' && '🎀 Normal'}
                {speedOpt === 'fast' && '⚡ Fast'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Transition Selector */}
      <div className="space-y-2">
        <label className="text-xs font-sans font-semibold text-[#542B38] uppercase tracking-wider block">
          Loop Transition
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['none', 'fade', 'slide'] as const).map((transOpt) => {
            const isSelected = settings.transition === transOpt;
            return (
              <button
                key={transOpt}
                onClick={() => onChangeSettings({ transition: transOpt })}
                className={`py-2 px-3 rounded-2xl text-xs font-sans font-medium capitalize transition-all ${
                  isSelected
                    ? 'bg-[#542B38] text-[#FFF9F5] shadow-sm'
                    : 'bg-[#FBE8EF] text-[#542B38] hover:bg-[#F4C7D7]'
                }`}
              >
                {transOpt === 'none' && 'Direct Loop'}
                {transOpt === 'fade' && 'Smooth Fade'}
                {transOpt === 'slide' && 'Bounce Slide'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Animated GIF Preview Window */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-sans font-semibold text-[#542B38] uppercase tracking-wider block">
            Live GIF Preview
          </label>
          <span className="text-[10px] font-sans text-[#B96F83] flex items-center gap-1">
            <Sparkles size={12} /> Live Animation Active
          </span>
        </div>

        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#FFF9F5] border border-[#F4C7D7] flex items-center justify-center shadow-inner">
          {activePhotoSrc ? (
            <div className="relative w-full h-full">
              <img
                src={activePhotoSrc}
                alt="Live GIF Animation Frame"
                className="w-full h-full object-cover transition-opacity duration-200"
                style={{
                  filter: currentFilter.cssFilter !== 'none' ? currentFilter.cssFilter : undefined,
                }}
              />
              {currentFilter.tintColor && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ backgroundColor: currentFilter.tintColor }}
                />
              )}
              {/* Badge overlay on GIF preview */}
              <div className="absolute bottom-2 left-2 bg-[#542B38]/80 backdrop-blur-xs text-[#FFF9F5] px-2.5 py-1 rounded-full text-[10px] font-serif tracking-wider flex items-center gap-1 shadow-xs">
                <span>MI BOOTH 🎀</span>
                <span className="text-[9px] opacity-75">• Frame 0{activeFrameIdx + 1}</span>
              </div>
            </div>
          ) : (
            <div className="text-center p-4 text-xs text-[#B96F83]">
              No photos captured yet
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
