import React from 'react';
import type { Frame } from '../../types';
import { BowDecoration } from '../common/BowDecoration';
import { Check } from 'lucide-react';

interface FrameCardProps {
  frame: Frame;
  isSelected: boolean;
  onSelect: (frame: Frame) => void;
}

export const FrameCard: React.FC<FrameCardProps> = ({
  frame,
  isSelected,
  onSelect,
}) => {
  return (
    <div
      onClick={() => onSelect(frame)}
      className={`group relative cursor-pointer rounded-2xl p-3 sm:p-4 bg-[#FFFFFF] transition-all duration-300 flex flex-col items-center justify-between text-center ${
        isSelected
          ? 'ring-2 ring-[#542B38] border-2 border-[#542B38] shadow-coquette-lg scale-[1.02] bg-[#FBE8EF]/40'
          : 'border border-[#F4C7D7] hover:border-[#D99AAA] hover:shadow-coquette hover:scale-[1.01]'
      }`}
    >
      {/* Selection Bow Badge */}
      {isSelected && (
        <div className="absolute top-2 right-2 z-20 bg-[#542B38] text-[#FFF9F5] p-1.5 rounded-full shadow-md">
          <BowDecoration size={14} color="#FFF9F5" />
        </div>
      )}

      {/* Frame Visual Thumbnail Preview */}
      <div className="relative w-full aspect-[1/2] rounded-xl overflow-hidden bg-[#FFF9F5] p-2 border border-[#F4C7D7]/40 mb-3 flex items-center justify-center">
        <img
          src={frame.thumbnailUrl || frame.imageUrl}
          alt={frame.name}
          className="w-full h-full object-contain drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Frame Info */}
      <div className="w-full space-y-1">
        <div className="flex items-center justify-between gap-1 px-1">
          <span className="font-serif font-bold text-sm text-[#542B38] truncate">
            {frame.name}
          </span>
          <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#FBE8EF] text-[#B96F83] border border-[#F4C7D7] shrink-0">
            {frame.category}
          </span>
        </div>
        <p className="text-[11px] text-[#542B38]/70 font-sans line-clamp-1 px-1">
          {frame.description}
        </p>
      </div>

      {/* Choice Indicator */}
      <div
        className={`w-full mt-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors flex items-center justify-center gap-1.5 ${
          isSelected
            ? 'bg-[#542B38] text-[#FFF9F5]'
            : 'bg-[#FBE8EF] text-[#542B38] group-hover:bg-[#F4C7D7]'
        }`}
      >
        {isSelected ? (
          <>
            <Check size={14} />
            <span>SELECTED 🎀</span>
          </>
        ) : (
          <span>SELECT FRAME</span>
        )}
      </div>
    </div>
  );
};
