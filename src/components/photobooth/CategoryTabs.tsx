import React from 'react';
import type { FrameCategory } from '../../types';

interface CategoryTabsProps {
  categories: FrameCategory[];
  activeCategory: FrameCategory;
  onSelectCategory: (category: FrameCategory) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <div className="w-full overflow-x-auto scrollbar-none py-2 px-1">
      <div className="flex items-center gap-2 min-w-max">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                isSelected
                  ? 'bg-[#542B38] text-[#FFF9F5] shadow-sm border border-[#542B38]'
                  : 'bg-[#FFFFFF] text-[#542B38] border border-[#F4C7D7] hover:bg-[#FBE8EF]'
              }`}
            >
              {isSelected ? `🎀 ${cat}` : cat}
            </button>
          );
        })}
      </div>
    </div>
  );
};
