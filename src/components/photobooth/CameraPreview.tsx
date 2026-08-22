import React from 'react';
import type { Frame } from '../../types';
import type { CameraState } from '../../hooks/useCamera';
import { Camera, Sparkles, AlertCircle } from 'lucide-react';
import { BowDecoration } from '../common/BowDecoration';

interface CameraPreviewProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  cameraState: CameraState;
  selectedFrame: Frame | null;
  photos: (string | null)[];
  activeSlotIndex: number; // 0, 1, or 2
  isMirrored?: boolean;
  onStartCamera: () => void;
  onEnableDemoMode: () => void;
  isCapturing?: boolean;
}

// 3 Photo Slot coordinates matching the transparent SVG frame cutouts (in percentages)
const SLOT_STYLES: React.CSSProperties[] = [
  { top: '5.71%', left: '6.67%', width: '86.67%', height: '24.29%' },
  { top: '32.14%', left: '6.67%', width: '86.67%', height: '24.29%' },
  { top: '58.57%', left: '6.67%', width: '86.67%', height: '24.29%' },
];

export const CameraPreview: React.FC<CameraPreviewProps> = ({
  videoRef,
  canvasRef,
  cameraState,
  selectedFrame,
  photos,
  activeSlotIndex,
  isMirrored = true,
  onStartCamera,
  onEnableDemoMode,
  isCapturing = false,
}) => {
  const safeActiveIndex = Math.max(0, Math.min(2, activeSlotIndex));

  return (
    <div className="relative w-[230px] sm:w-[260px] aspect-[600/1400] bg-[#FFF9F5] rounded-2xl overflow-hidden shadow-photo-strip border-2 border-[#F4C7D7] mx-auto flex flex-col items-center justify-center shrink-0 select-none">
      
      {/* Hidden processing canvas for frame captures */}
      <canvas ref={canvasRef} className="hidden" />

      {/* 1. Static Slots Background Layer (Captured Photos or Numbered Placeholders 01, 02, 03) */}
      {SLOT_STYLES.map((slotStyle, idx) => {
        const photoSrc = photos[idx];
        const isCurrentActive = idx === safeActiveIndex;

        return (
          <div
            key={idx}
            className="absolute rounded-lg overflow-hidden bg-[#FBE8EF] border border-[#F4C7D7]/50 shadow-inner flex items-center justify-center"
            style={slotStyle}
          >
            {photoSrc && !isCurrentActive ? (
              /* Captured Photo */
              <img
                src={photoSrc}
                alt={`Slot ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            ) : cameraState.isDemoMode && isCurrentActive ? (
              /* Demo Mode active on current slot */
              <div className="w-full h-full bg-gradient-to-b from-[#FBE8EF] to-[#D99AAA] flex flex-col items-center justify-center p-2 text-center text-[#542B38] space-y-1 animate-pulse-subtle">
                <BowDecoration size={16} color="#542B38" />
                <span className="font-serif text-sm font-bold">DEMO POSE 0{idx + 1}</span>
                <span className="text-[9px] font-sans text-[#B96F83]">✨ Preview</span>
              </div>
            ) : (
              /* Sequential Placeholder Cards 01, 02, 03 */
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#FDF3F7] text-[#542B38] space-y-0.5 p-2">
                <BowDecoration size={16} color="#B96F83" />
                <span className="font-serif font-bold text-xl text-[#542B38] leading-none">
                  0{idx + 1}
                </span>
                <span className="text-[9px] font-sans text-[#B96F83] tracking-widest uppercase font-semibold">
                  POSE 0{idx + 1}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* 2. SINGLE PERMANENT VIDEO ELEMENT positioned over activeSlotIndex */}
      {/* Explicit transformOrigin & transform for 100% clean mirror / non-mirror flip without layout distortion */}
      <div
        className={`absolute rounded-lg overflow-hidden border-2 border-[#542B38] shadow-md z-10 transition-all duration-300 ${
          cameraState.isStreaming && !cameraState.isDemoMode ? 'block' : 'hidden'
        }`}
        style={SLOT_STYLES[safeActiveIndex]}
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          style={{
            transform: isMirrored ? 'scaleX(-1)' : 'scaleX(1)',
            transformOrigin: 'center center',
          }}
        />
        <div className="absolute top-1 left-1 bg-[#542B38] text-[#FFF9F5] px-1.5 py-0.5 rounded-full text-[8px] font-sans font-bold tracking-wider uppercase shadow-xs pointer-events-none">
          SNAP 0{safeActiveIndex + 1}
        </div>
      </div>

      {/* 3. Transparent PNG Frame Overlay */}
      {selectedFrame?.imageUrl && (
        <img
          src={selectedFrame.imageUrl}
          alt={selectedFrame.name}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-20"
        />
      )}

      {/* 4. Shutter Flash Animation Effect */}
      {isCapturing && (
        <div className="absolute inset-0 bg-[#FFFFFF] z-40 animate-shutter pointer-events-none" />
      )}

      {/* 5. Fallback Permission / Error Card when camera is not streaming */}
      {!cameraState.isStreaming && (
        <div className="absolute inset-2 z-30 p-4 text-center bg-[#FFF9F5]/95 backdrop-blur-xs rounded-xl border border-[#F4C7D7] shadow-coquette flex flex-col items-center justify-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] flex items-center justify-center text-[#542B38]">
            <BowDecoration size={20} color="#542B38" />
          </div>
          <div>
            <h3 className="font-serif text-base font-bold text-[#542B38]">
              Ready when you are ♡
            </h3>
            <p className="text-[10px] font-sans text-[#B96F83] mt-0.5">
              Allow camera access to take your 3 photos.
            </p>
          </div>

          {cameraState.error && (
            <div className="text-[9px] font-sans bg-[#FBE8EF] text-[#542B38] p-2 rounded-lg border border-[#F4C7D7] flex items-center gap-1 justify-center max-w-xs">
              <AlertCircle size={12} className="text-[#B96F83] shrink-0" />
              <span>{cameraState.error}</span>
            </div>
          )}

          <div className="space-y-1.5 w-full pt-1">
            <button
              onClick={onStartCamera}
              className="w-full py-2 px-3 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-medium text-[11px] tracking-wider uppercase transition-all shadow-xs flex items-center justify-center gap-1.5"
            >
              <Camera size={14} />
              <span>ALLOW CAMERA</span>
            </button>
            <button
              onClick={onEnableDemoMode}
              className="w-full py-1.5 px-3 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] font-medium text-[10px] transition-colors flex items-center justify-center gap-1"
            >
              <Sparkles size={12} className="text-[#B96F83]" />
              <span>Try Demo Camera</span>
            </button>
          </div>
        </div>
      )}

      {/* Frame Label Badge at top */}
      {selectedFrame && cameraState.isStreaming && (
        <div className="absolute top-2 left-2 z-30 bg-[#FFFFFF]/85 backdrop-blur-xs px-2 py-0.5 rounded-full border border-[#F4C7D7] text-[9px] font-serif text-[#542B38] flex items-center gap-1 shadow-xs">
          <BowDecoration size={10} color="#542B38" />
          <span>{selectedFrame.name}</span>
        </div>
      )}

    </div>
  );
};
