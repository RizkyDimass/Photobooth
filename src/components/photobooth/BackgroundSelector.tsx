import React, { useRef } from 'react';
import type { BackgroundOption } from '../../data/backgrounds';
import { RECOMMENDED_BACKGROUNDS } from '../../data/backgrounds';
import { BowDecoration } from '../common/BowDecoration';
import { Upload, Palette, Check } from 'lucide-react';

interface BackgroundSelectorProps {
  currentBgColor?: string;
  currentBgImage?: string | null;
  onSelectColor: (color: string) => void;
  onSelectImage: (imageDataUrl: string | null) => void;
}

export const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({
  currentBgColor = '#FFF9F5',
  currentBgImage = null,
  onSelectColor,
  onSelectImage,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          onSelectImage(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (preset: BackgroundOption) => {
    if (preset.type === 'color') {
      onSelectColor(preset.value);
      onSelectImage(null);
    } else {
      onSelectImage(preset.value);
    }
  };

  return (
    <div className="w-full bg-[#FFFFFF] rounded-3xl p-5 border border-[#F4C7D7] shadow-coquette space-y-5">
      
      {/* Header */}
      <div className="flex items-center gap-2">
        <BowDecoration size={20} color="#542B38" />
        <div>
          <h4 className="font-serif text-lg font-bold text-[#542B38]">
            Frame Background 🎨
          </h4>
          <p className="text-xs text-[#B96F83] font-sans">
            Choose from recommended cute coquette backgrounds or upload your own pattern.
          </p>
        </div>
      </div>

      {/* Recommended Presets */}
      <div className="space-y-2">
        <label className="text-xs font-sans font-semibold text-[#542B38] uppercase tracking-wider block">
          Recommended Backgrounds
        </label>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
          {RECOMMENDED_BACKGROUNDS.map((bg) => {
            const isSelected =
              bg.type === 'color'
                ? !currentBgImage && currentBgColor === bg.value
                : currentBgImage === bg.value;

            return (
              <button
                key={bg.id}
                onClick={() => handleSelectPreset(bg)}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-2xl border transition-all duration-300 ${
                  isSelected
                    ? 'bg-[#FBE8EF] ring-2 ring-[#542B38] border-[#542B38] scale-105 shadow-xs'
                    : 'bg-[#FFF9F5] border-[#F4C7D7] hover:border-[#D99AAA]'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl border border-[#F4C7D7] shadow-inner relative flex items-center justify-center overflow-hidden"
                  style={{
                    backgroundColor: bg.type === 'color' ? bg.value : '#FFF9F5',
                    backgroundImage: bg.type === 'pattern' ? `url(${bg.value})` : undefined,
                    backgroundSize: 'cover',
                  }}
                >
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-[#542B38] text-[#FFF9F5] flex items-center justify-center shadow-xs">
                      <Check size={12} />
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-sans font-medium text-[#542B38] truncate w-full text-center">
                  {bg.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Actions: Color Picker & File Upload */}
      <div className="pt-2 border-t border-[#F4C7D7]/40 grid grid-cols-1 sm:grid-cols-2 gap-3">
        
        {/* Custom Color Picker */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#FFF9F5] border border-[#F4C7D7]">
          <div className="flex items-center gap-2">
            <Palette size={16} className="text-[#B96F83]" />
            <span className="text-xs font-sans font-semibold text-[#542B38]">
              Custom Solid Color
            </span>
          </div>
          <input
            type="color"
            value={currentBgColor}
            onChange={(e) => {
              onSelectColor(e.target.value);
              onSelectImage(null);
            }}
            className="w-7 h-7 rounded-lg cursor-pointer border-0 bg-transparent"
          />
        </div>

        {/* Upload Custom Pattern / Image */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-[#FBE8EF] hover:bg-[#F4C7D7] border border-[#F4C7D7] text-[#542B38] font-sans text-xs font-semibold transition-colors"
        >
          <Upload size={16} className="text-[#B96F83]" />
          <span>Upload Custom Pattern</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </button>

      </div>

    </div>
  );
};
