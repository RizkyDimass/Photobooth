import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { CameraPreview } from '../components/photobooth/CameraPreview';
import { CameraControls } from '../components/photobooth/CameraControls';
import { CountdownOverlay } from '../components/photobooth/CountdownOverlay';
import { RetakePanel } from '../components/photobooth/RetakePanel';
import { useCamera } from '../hooks/useCamera';
import { usePhotoSession } from '../context/PhotoSessionContext';
import { BowDecoration } from '../components/common/BowDecoration';
import { Sparkles } from 'lucide-react';

export const CameraPage: React.FC = () => {
  const navigate = useNavigate();
  const { videoRef, canvasRef, state: cameraState, startCamera, captureFrame, enableDemoMode } = useCamera();
  const {
    session,
    setTimer,
    saveCapturedPhoto,
    retakeSinglePhoto,
    retakeTargetIndex,
    clearRetakeTarget,
  } = usePhotoSession();

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCapturingFlash, setIsCapturingFlash] = useState(false);
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [isMirrored, setIsMirrored] = useState(true); // Default to Mirror ON for natural selfie camera view
  const [autoNotice, setAutoNotice] = useState<string | null>(null);

  const activeSlotIndexRef = useRef(0);

  // Auto start camera on page mount
  useEffect(() => {
    startCamera();
  }, [startCamera]);

  // Determine current active photo slot index
  const activeSlotIndex = retakeTargetIndex !== null ? retakeTargetIndex : currentStep;
  activeSlotIndexRef.current = activeSlotIndex;

  // Single Photo Capture with Countdown (returns Promise)
  const capturePhotoPromise = (targetSlot: number): Promise<void> => {
    return new Promise((resolve) => {
      let count = session.timer;
      setCountdown(count);

      const interval = setInterval(() => {
        count -= 1;
        if (count > 0) {
          setCountdown(count);
        } else {
          clearInterval(interval);
          setCountdown(null);

          // Flash & Capture passing current isMirrored state
          setIsCapturingFlash(true);
          const photoData = captureFrame(isMirrored);

          setTimeout(() => {
            setIsCapturingFlash(false);
            if (photoData) {
              saveCapturedPhoto(photoData, targetSlot);
            }
            resolve();
          }, 300);
        }
      }, 1000);
    });
  };

  // Main Trigger Handler
  const handleStartCaptureSequence = async () => {
    if (!cameraState.isStreaming) return;

    // Retake scenario or Manual Mode
    if (retakeTargetIndex !== null || !isAutoMode) {
      await capturePhotoPromise(activeSlotIndex);
      if (retakeTargetIndex !== null) {
        clearRetakeTarget();
      } else if (currentStep < 2) {
        setCurrentStep((prev) => prev + 1);
      }
      return;
    }

    // AUTO PHOTO MODE: Continuous 3-photo sequence with pose pauses
    for (let slot = 0; slot < 3; slot++) {
      setCurrentStep(slot);
      if (slot > 0) {
        setAutoNotice(`GET READY FOR POSE 0${slot + 1}! 🎀`);
        await new Promise((r) => setTimeout(r, 1500));
        setAutoNotice(null);
      }

      await capturePhotoPromise(slot);
    }
  };

  const handleRetakeSingle = (idx: number) => {
    retakeSinglePhoto(idx);
  };

  const handleContinueToEdit = () => {
    navigate('/edit');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#542B38] justify-between">
      <Header />

      <main className="flex-1 py-6 px-4 max-w-5xl mx-auto w-full my-auto flex flex-col justify-center">
        
        {/* 2-Column Ergonomic Layout (Left: Frame & Camera | Right: Controls & Review) */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 lg:gap-10">
          
          {/* LEFT SIDE: Physical Photobooth Frame Strip with Live Camera Overlay */}
          <div className="relative flex justify-center shrink-0">
            <CameraPreview
              videoRef={videoRef}
              canvasRef={canvasRef}
              cameraState={cameraState}
              selectedFrame={session.selectedFrame}
              photos={session.photos}
              activeSlotIndex={activeSlotIndex}
              isMirrored={isMirrored}
              onStartCamera={startCamera}
              onEnableDemoMode={enableDemoMode}
              isCapturing={isCapturingFlash}
            />
            <CountdownOverlay count={countdown} />
          </div>

          {/* RIGHT SIDE: Controls & 3-Photo Review/Retake Panel */}
          <div className="w-full max-w-md space-y-4 flex flex-col justify-center">
            
            {/* Header Title */}
            <div className="text-left space-y-1">
              <div className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold text-[#B96F83] uppercase tracking-widest">
                <BowDecoration size={12} color="#542B38" />
                <span>STEP 02 OF 04 • CAMERA BOOTH</span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#542B38]">
                {retakeTargetIndex !== null
                  ? `RETAKE PHOTO 0${retakeTargetIndex + 1}`
                  : `LET'S TAKE SOME PICTURES 🎀`}
              </h1>
              {autoNotice && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] text-[#542B38] text-xs font-serif font-bold animate-bounce mt-1">
                  <Sparkles size={14} className="text-[#B96F83]" />
                  <span>{autoNotice}</span>
                </div>
              )}
            </div>

            {/* Shutter, Mirror & Mode Controls */}
            <CameraControls
              currentStep={activeSlotIndex}
              timer={session.timer}
              isAutoMode={isAutoMode}
              isMirrored={isMirrored}
              onSelectTimer={setTimer}
              onToggleAutoMode={setIsAutoMode}
              onToggleMirror={() => setIsMirrored((prev) => !prev)}
              onStartCapture={handleStartCaptureSequence}
              isCountingDown={countdown !== null || Boolean(autoNotice)}
              disabled={!cameraState.isStreaming}
              retakeIndexLabel={
                retakeTargetIndex !== null ? `RETAKING PHOTO 0${retakeTargetIndex + 1}` : null
              }
            />

            {/* 3-Photo Live Review & Retake Grid */}
            <RetakePanel
              photos={session.photos}
              onRetakeSingle={handleRetakeSingle}
              onContinue={handleContinueToEdit}
            />

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};
