import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { PhotoStripPreview } from '../components/photobooth/PhotoStripPreview';
import { usePhotoSession } from '../context/PhotoSessionContext';
import { BowDecoration } from '../components/common/BowDecoration';
import { Download, RefreshCw, Sparkles } from 'lucide-react';
import { Toast } from '../components/common/Toast';
import { generatePhotoGif } from '../services/gifService';

export const DownloadPage: React.FC = () => {
  const navigate = useNavigate();
  const { session, resetSession, generateFinalOutputs, isCompleted } = usePhotoSession();

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);

  const validPhotos = session.photos.filter((p): p is string => Boolean(p));

  // Live frame animation player fallback for preview
  useEffect(() => {
    if (validPhotos.length === 0) return;
    const interval = setInterval(() => {
      setActiveFrameIdx((prev) => (prev + 1) % validPhotos.length);
    }, 400);
    return () => clearInterval(interval);
  }, [validPhotos.length]);

  // Trigger celebration micro-animation on open
  useEffect(() => {
    if (!isCompleted) {
      navigate('/booth');
      return;
    }

    generateFinalOutputs();

    // Gentle floating confetti (subtle blush pink, gold & soft cream colors)
    const end = Date.now() + 1500;
    const colors = ['#F4C7D7', '#D99AAA', '#FFF9F5', '#B96F83'];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        shapes: ['circle'],
        scalar: 0.8,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        shapes: ['circle'],
        scalar: 0.8,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, [isCompleted, navigate]);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleDownloadPhoto = () => {
    if (!session.finalPhotoStrip) return;
    const link = document.createElement('a');
    link.href = session.finalPhotoStrip;
    link.download = `mi-booth-${todayStr}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToastMessage('Photo strip downloaded successfully 🎀');
  };

  const handleDownloadGif = async () => {
    let gifToDownload = session.finalGif;

    if (!gifToDownload && validPhotos.length > 0) {
      setToastMessage('Generating 15s Video file... 🎀');
      gifToDownload = await generatePhotoGif(validPhotos, session.gifSettings);
    }

    if (!gifToDownload) {
      setToastMessage('Could not generate video, please try again 🎀');
      return;
    }

    const link = document.createElement('a');
    link.href = gifToDownload;
    link.download = `mi-booth-video-${todayStr}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToastMessage('Animated 15s Video downloaded successfully 🎀');
  };

  const handleDownloadSinglePhoto = (index: number) => {
    const photoSrc = session.photos[index] || session.originalPhotos[index];
    if (!photoSrc) return;

    const link = document.createElement('a');
    link.href = photoSrc;
    link.download = `mi-booth-pose-0${index + 1}-${todayStr}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToastMessage(`Pose 0${index + 1} saved without frame 🎀`);
  };

  const handleStartNewSession = () => {
    resetSession();
    navigate('/frames');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#542B38]">
      <Header />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-12">
        
        {/* Hero Section */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] text-[#B96F83] text-xs font-sans font-semibold tracking-widest uppercase">
            <BowDecoration size={14} color="#542B38" />
            <span>STEP 04 OF 04 • KEEP THE MOMENT</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#542B38]">
            Your little memory is ready ♡
          </h1>
          <p className="text-sm font-sans text-[#542B38]/80">
            Save your photo strip, 15-second video, or raw photos one by one!
          </p>
        </div>

        {/* Section 1: 2-Card Row for Photo Strip & 15s Video */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Card 1: Photo Strip PNG */}
          <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#F4C7D7] shadow-coquette flex flex-col items-center justify-between space-y-6 text-center">
            
            <div className="space-y-1">
              <span className="text-xs font-sans font-semibold text-[#B96F83] uppercase tracking-wider block">
                Printed Photo Strip
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#542B38]">
                High-Res PNG Strip
              </h3>
            </div>

            {/* Photo Strip Render */}
            <div className="py-2">
              <PhotoStripPreview
                photos={session.photos}
                frame={session.selectedFrame}
                filter={session.filter}
                bgColor={session.customBgColor}
                bgImage={session.customBgImage}
                className="scale-95"
              />
            </div>

            <button
              onClick={handleDownloadPhoto}
              disabled={!session.finalPhotoStrip}
              className="w-full py-3.5 px-6 rounded-full bg-[#F4C7D7] hover:bg-[#D99AAA] text-[#542B38] font-serif font-bold text-sm tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 border border-[#D99AAA]/50 disabled:opacity-50"
            >
              <Download size={18} />
              <span>DOWNLOAD PHOTO STRIP</span>
            </button>

          </div>

          {/* Card 2: 15s Animated Video / GIF */}
          <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#F4C7D7] shadow-coquette flex flex-col items-center justify-between space-y-6 text-center">
            
            <div className="space-y-1">
              <span className="text-xs font-sans font-semibold text-[#B96F83] uppercase tracking-wider block">
                Moving Memory • 15 Seconds
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#542B38]">
                15s Video / GIF 🎥
              </h3>
            </div>

            {/* GIF / Video Preview Render */}
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#F4C7D7] bg-[#FFF9F5] flex items-center justify-center shadow-inner my-auto max-w-[280px] relative">
              {session.finalGif ? (
                <img
                  src={session.finalGif}
                  alt="Final Photobooth Animated Memory"
                  className="w-full h-full object-cover"
                />
              ) : validPhotos.length > 0 ? (
                <div className="relative w-full h-full">
                  <img
                    src={validPhotos[activeFrameIdx] || validPhotos[0]}
                    alt="Live Animated Video Player"
                    className="w-full h-full object-cover transition-opacity duration-200"
                  />
                  <div className="absolute bottom-2 left-2 bg-[#542B38]/80 text-[#FFF9F5] px-2 py-0.5 rounded-full text-[9px] font-sans flex items-center gap-1">
                    <Sparkles size={10} /> Live 15s Preview
                  </div>
                </div>
              ) : (
                <div className="text-xs font-sans text-[#B96F83]">
                  Rendering 15s Video...
                </div>
              )}
            </div>

            <button
              onClick={handleDownloadGif}
              disabled={validPhotos.length === 0}
              className="w-full py-3.5 px-6 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Download size={18} />
              <span>DOWNLOAD 15s VIDEO / GIF 🎥</span>
            </button>

          </div>

        </div>

        {/* Section 2: Download Individual Raw Photos Without Frame */}
        <div className="max-w-4xl mx-auto space-y-5 pt-6 border-t border-[#F4C7D7]/40">
          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] text-[#B96F83] text-[11px] font-sans font-semibold tracking-wider uppercase">
              <BowDecoration size={12} color="#542B38" />
              <span>RAW SINGLE PHOTOS</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#542B38]">
              Download Photos Without Frame 📸
            </h3>
            <p className="text-xs font-sans text-[#B96F83]">
              Save your individual original photo captures directly to your device.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {session.photos.map((src, idx) => (
              <div
                key={idx}
                className="bg-[#FFFFFF] rounded-2xl p-4 border border-[#F4C7D7] shadow-coquette flex flex-col items-center space-y-3 text-center"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FFF9F5] border border-[#F4C7D7]/60 shadow-inner">
                  {src ? (
                    <img
                      src={src}
                      alt={`Single Photo ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#B96F83]">
                      Pose #{idx + 1}
                    </div>
                  )}
                  <div className="absolute top-2 left-2 bg-[#542B38] text-[#FFF9F5] px-2 py-0.5 rounded-full text-[9px] font-sans font-bold">
                    POSE 0{idx + 1}
                  </div>
                </div>

                <button
                  onClick={() => handleDownloadSinglePhoto(idx)}
                  disabled={!src}
                  className="w-full py-2.5 px-3 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] font-sans font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 border border-[#F4C7D7] disabled:opacity-50"
                >
                  <Download size={14} className="text-[#B96F83]" />
                  <span>SAVE POSE 0{idx + 1} 📸</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Action: Start New Session */}
        <div className="text-center pt-6 space-y-3">
          <button
            onClick={handleStartNewSession}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] font-serif font-bold text-sm tracking-wider uppercase transition-all border border-[#F4C7D7] shadow-sm"
          >
            <RefreshCw size={16} className="text-[#B96F83]" />
            <span>TAKE ANOTHER (ONE MORE? 🎀)</span>
          </button>
          <p className="text-xs font-sans text-[#B96F83]">
            Thank you for creating cute memories with MI BOOTH ♡
          </p>
        </div>

      </main>

      <Footer />

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  );
};
