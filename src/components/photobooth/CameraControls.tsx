import React, { useState } from 'react';
import { Camera, Clock, ChevronUp, Sparkles, FlipHorizontal } from 'lucide-react';
import { BowDecoration } from '../common/BowDecoration';

interface CameraControlsProps {
  currentStep: number; // 0, 1, 2
  timer: 3 | 5 | 10;
  isAutoMode: boolean;
  isMirrored: boolean;
  onSelectTimer: (t: 3 | 5 | 10) => void;
  onToggleAutoMode: (auto: boolean) => void;
  onToggleMirror: () => void;
  onStartCapture: () => void;
  isCountingDown: boolean;
  disabled?: boolean;
  retakeIndexLabel?: string | null;
}

export const CameraControls: React.FC<CameraControlsProps> = ({
  currentStep,
  timer,
  isAutoMode,
  isMirrored,
  onSelectTimer,
  onToggleAutoMode,
  onToggleMirror,
  onStartCapture,
  isCountingDown,
  disabled = false,
  retakeIndexLabel = null,
}) => {
  const [timerMenuOpen, setTimerMenuOpen] = useState(false);
  const timerOptions: (3 | 5 | 10)[] = [3, 5, 10];

  return (
    <div className="w-full max-w-md mx-auto bg-[#FFFFFF] rounded-3xl p-4 sm:p-5 border border-[#F4C7D7] shadow-coquette space-y-3.5">
      
      {/* Mode Toggle: Manual vs Auto Photo & Mirror Toggle */}
      <div className="flex items-center justify-between text-xs font-sans border-b border-[#F4C7D7]/40 pb-3">
        <div className="flex items-center gap-1.5 text-[#542B38] font-semibold">
          <BowDecoration size={14} color="#542B38" />
          <span>
            {retakeIndexLabel ? (
              <span className="text-[#B96F83] underline">{retakeIndexLabel}</span>
            ) : isAutoMode ? (
              <span className="text-[#B96F83] font-bold">AUTO PHOTO ACTIVE 🎀</span>
            ) : (
              `LET'S TAKE PICTURES (${currentStep + 1} / 3)`
            )}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Mirror Mode Toggle Button */}
          <button
            type="button"
            onClick={onToggleMirror}
            disabled={disabled || isCountingDown}
            className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold transition-all flex items-center gap-1 border ${
              isMirrored
                ? 'bg-[#FBE8EF] text-[#542B38] border-[#F4C7D7] shadow-xs'
                : 'bg-[#FFF9F5] text-[#542B38]/70 border-[#F4C7D7] hover:text-[#542B38]'
            }`}
            title="Toggle Mirror Camera View"
          >
            <FlipHorizontal size={12} className="text-[#B96F83]" />
            <span>{isMirrored ? '🪞 Mirror: ON' : '📷 Mirror: OFF'}</span>
          </button>

          {/* Manual / Auto Toggle Switch */}
          <div className="flex items-center bg-[#FFF9F5] p-1 rounded-full border border-[#F4C7D7]">
            <button
              type="button"
              onClick={() => onToggleAutoMode(false)}
              disabled={disabled || isCountingDown}
              className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold transition-all ${
                !isAutoMode
                  ? 'bg-[#542B38] text-[#FFF9F5] shadow-xs'
                  : 'text-[#542B38]/70 hover:text-[#542B38]'
              }`}
            >
              Manual
            </button>
            <button
              type="button"
              onClick={() => onToggleAutoMode(true)}
              disabled={disabled || isCountingDown}
              className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold transition-all ${
                isAutoMode
                  ? 'bg-[#542B38] text-[#FFF9F5] shadow-xs'
                  : 'text-[#542B38]/70 hover:text-[#542B38]'
              }`}
            >
              Auto 🎀
            </button>
          </div>
        </div>
      </div>

      {/* Timer Selection & Main Shutter Button Bar */}
      <div className="flex items-center justify-between gap-3 pt-0.5">
        
        {/* Timer Selector Button & Popup */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setTimerMenuOpen(!timerMenuOpen)}
            disabled={disabled || isCountingDown}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] font-medium text-xs border border-[#F4C7D7] transition-colors disabled:opacity-50"
          >
            <Clock size={14} className="text-[#B96F83]" />
            <span>{timer}s</span>
            <ChevronUp size={12} className={`transition-transform ${timerMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Timer Dropdown Menu */}
          {timerMenuOpen && (
            <div className="absolute bottom-full mb-2 left-0 z-30 bg-[#FFFFFF] rounded-2xl p-1.5 border border-[#F4C7D7] shadow-coquette-lg space-y-1 w-28 animate-in fade-in-50">
              {timerOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    onSelectTimer(opt);
                    setTimerMenuOpen(false);
                  }}
                  className={`w-full py-1.5 px-3 rounded-xl text-left text-xs font-sans transition-colors ${
                    timer === opt
                      ? 'bg-[#542B38] text-[#FFF9F5] font-semibold'
                      : 'text-[#542B38] hover:bg-[#FBE8EF]'
                  }`}
                >
                  {opt} Seconds
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Shutter Capture Button */}
        <button
          onClick={onStartCapture}
          disabled={disabled || isCountingDown}
          className="flex-1 py-3 px-5 rounded-full bg-[#F4C7D7] hover:bg-[#D99AAA] text-[#542B38] font-serif font-bold text-sm tracking-wider transition-all duration-300 shadow-coquette hover:shadow-coquette-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 border border-[#D99AAA]/50"
        >
          {isAutoMode ? <Sparkles size={18} /> : <Camera size={18} />}
          <span>
            {isCountingDown
              ? 'POSING...'
              : isAutoMode
              ? 'START AUTO BOOTH 🎀'
              : 'CAPTURE 🎀'}
          </span>
        </button>

      </div>

    </div>
  );
};
