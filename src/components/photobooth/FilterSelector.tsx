import React from 'react';
import type { FilterId } from '../../types';
import { PHOTO_FILTERS } from '../../data/filters';

interface FilterSelectorProps {
  selectedFilter: FilterId;
  onSelectFilter: (filterId: FilterId) => void;
  samplePhotoUrl?: string | null;
}

export const FilterSelector: React.FC<FilterSelectorProps> = ({
  selectedFilter,
  onSelectFilter,
  samplePhotoUrl,
}) => {
  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-serif text-lg font-bold text-[#542B38]">
          Select Filter 🎨
        </h4>
        <span className="text-xs text-[#B96F83] font-sans">
          10 Curated Aesthetic Tones
        </span>
      </div>

      <div className="w-full overflow-x-auto scrollbar-none py-1">
        <div className="flex items-center gap-3 min-w-max px-1">
          {PHOTO_FILTERS.map((f) => {
            const isSelected = selectedFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => onSelectFilter(f.id)}
                className={`flex flex-col items-center gap-2 p-2 rounded-2xl transition-all duration-300 ${
                  isSelected
                    ? 'bg-[#FBE8EF] ring-2 ring-[#542B38] border border-[#542B38] scale-105 shadow-sm'
                    : 'bg-[#FFFFFF] border border-[#F4C7D7] hover:border-[#D99AAA]'
                }`}
              >
                {/* Thumbnail Filter Preview */}
                <div
                  className="w-16 h-16 rounded-xl overflow-hidden border border-[#F4C7D7] relative bg-[#FFF9F5] shadow-inner"
                  style={{ backgroundColor: f.previewBg }}
                >
                  {samplePhotoUrl ? (
                    <img
                      src={samplePhotoUrl}
                      alt={f.name}
                      className="w-full h-full object-cover"
                      style={{ filter: f.cssFilter }}
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{ filter: f.cssFilter }}
                    />
                  )}
                  {f.tintColor && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ backgroundColor: f.tintColor }}
                    />
                  )}
                </div>

                {/* Filter Label */}
                <span
                  className={`text-xs font-sans font-medium ${
                    isSelected ? 'text-[#542B38] font-bold' : 'text-[#542B38]/80'
                  }`}
                >
                  {f.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
