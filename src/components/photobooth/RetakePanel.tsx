import React from 'react';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { BowDecoration } from '../common/BowDecoration';

interface RetakePanelProps {
  photos: (string | null)[];
  onRetakeSingle: (index: number) => void;
  onContinue: () => void;
  isProcessing?: boolean;
}

export const RetakePanel: React.FC<RetakePanelProps> = ({
  photos,
  onRetakeSingle,
  onContinue,
  isProcessing = false,
}) => {
  const isAllCaptured = photos.every(Boolean);

  return (
    <div className="w-full bg-[#FFFFFF] rounded-3xl p-4 sm:p-5 border border-[#F4C7D7] shadow-coquette space-y-4">
      
      <div className="flex items-center justify-between border-b border-[#F4C7D7]/40 pb-2">
        <div className="flex items-center gap-1.5">
          <BowDecoration size={14} color="#542B38" />
          <h3 className="font-serif text-base font-bold text-[#542B38]">
            3 Photos Review & Retake 🎀
          </h3>
        </div>
        <span className="text-[10px] font-sans text-[#B96F83]">
          {photos.filter(Boolean).length} / 3 Snapped
        </span>
      </div>

      {/* 3 Photo Cards Row */}
      <div className="grid grid-cols-3 gap-2.5">
        {photos.map((src, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center gap-1.5 bg-[#FFF9F5] p-2 rounded-2xl border border-[#F4C7D7]/60"
          >
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FBE8EF] border border-[#D99AAA]/30 shadow-xs">
              {src ? (
                <img
                  src={src}
                  alt={`Photo ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-[10px] font-sans text-[#B96F83] space-y-0.5">
                  <BowDecoration size={12} color="#D99AAA" />
                  <span>Slot 0{idx + 1}</span>
                </div>
              )}
              <div className="absolute top-1 left-1 bg-[#542B38] text-[#FFF9F5] px-1.5 py-0.5 rounded-full text-[8px] font-sans font-bold">
                #{idx + 1}
              </div>
            </div>

            {/* Individual Retake Button */}
            <button
              onClick={() => onRetakeSingle(idx)}
              disabled={!src}
              className="w-full py-1 px-1.5 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] text-[9px] font-semibold transition-colors flex items-center justify-center gap-1 border border-[#F4C7D7] disabled:opacity-40"
            >
              <RefreshCw size={9} className="text-[#B96F83]" />
              <span>RETAKE</span>
            </button>
          </div>
        ))}
      </div>

      {/* Continue to Edit Page */}
      <button
        onClick={onContinue}
        disabled={isProcessing || !isAllCaptured}
        className="w-full py-3 px-5 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <span>MAKE IT YOURS (EDIT)</span>
        <ArrowRight size={14} />
      </button>

    </div>
  );
};
