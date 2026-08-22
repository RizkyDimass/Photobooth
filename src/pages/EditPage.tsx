import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { PhotoStripPreview } from '../components/photobooth/PhotoStripPreview';
import { FilterSelector } from '../components/photobooth/FilterSelector';
import { BackgroundSelector } from '../components/photobooth/BackgroundSelector';
import { GifControls } from '../components/photobooth/GifControls';
import { FrameCard } from '../components/photobooth/FrameCard';
import { usePhotoSession } from '../context/PhotoSessionContext';
import { useFrames } from '../context/FrameContext';
import { BowDecoration } from '../components/common/BowDecoration';
import { Sparkles, Wand2, Image as ImageIcon, Palette, Film } from 'lucide-react';

export const EditPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    session,
    setFilter,
    setSelectedFrame,
    setCustomBgColor,
    setCustomBgImage,
    setGifSettings,
    generateFinalOutputs,
    isCompleted,
  } = usePhotoSession();
  const { activeFrames } = useFrames();

  const [activeTab, setActiveTab] = useState<'filter' | 'frame' | 'background' | 'gif'>('filter');

  // Trigger output generation on page open
  useEffect(() => {
    if (isCompleted) {
      generateFinalOutputs();
    } else {
      navigate('/booth');
    }
  }, []);

  const handleContinueToDownload = async () => {
    await generateFinalOutputs();
    navigate('/download');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#542B38]">
      <Header />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#B96F83] uppercase tracking-widest">
            <BowDecoration size={14} color="#542B38" />
            <span>STEP 03 OF 04 • CUSTOMIZE STUDIO</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#542B38]">
            Make It Yours ♡
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#542B38]/70">
            Apply soft blush filters, change frame backgrounds, and create your animated GIF!
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-12 pt-2">
          
          {/* Left Column: Physical Photo Strip Preview */}
          <div className="w-full lg:w-auto flex flex-col items-center shrink-0">
            <div className="sticky top-28">
              <PhotoStripPreview
                photos={session.photos}
                frame={session.selectedFrame}
                filter={session.filter}
                bgColor={session.customBgColor}
                bgImage={session.customBgImage}
                className="scale-105"
              />
              <p className="text-[11px] font-sans text-center text-[#B96F83] mt-4">
                ✨ Live Physical Print Preview
              </p>
            </div>
          </div>

          {/* Right Column: Customization Tabs & Options */}
          <div className="flex-1 w-full max-w-xl space-y-6">
            
            {/* Navigation Tabs */}
            <div className="grid grid-cols-4 gap-1 bg-[#FFFFFF] p-1.5 rounded-full border border-[#F4C7D7] shadow-sm">
              
              <button
                onClick={() => setActiveTab('filter')}
                className={`py-2 px-2 rounded-full text-[11px] font-sans font-semibold transition-all flex items-center justify-center gap-1 ${
                  activeTab === 'filter'
                    ? 'bg-[#542B38] text-[#FFF9F5] shadow-xs'
                    : 'text-[#542B38] hover:bg-[#FBE8EF]'
                }`}
              >
                <Wand2 size={12} />
                <span>FILTER</span>
              </button>

              <button
                onClick={() => setActiveTab('frame')}
                className={`py-2 px-2 rounded-full text-[11px] font-sans font-semibold transition-all flex items-center justify-center gap-1 ${
                  activeTab === 'frame'
                    ? 'bg-[#542B38] text-[#FFF9F5] shadow-xs'
                    : 'text-[#542B38] hover:bg-[#FBE8EF]'
                }`}
              >
                <ImageIcon size={12} />
                <span>FRAME</span>
              </button>

              <button
                onClick={() => setActiveTab('background')}
                className={`py-2 px-2 rounded-full text-[11px] font-sans font-semibold transition-all flex items-center justify-center gap-1 ${
                  activeTab === 'background'
                    ? 'bg-[#542B38] text-[#FFF9F5] shadow-xs'
                    : 'text-[#542B38] hover:bg-[#FBE8EF]'
                }`}
              >
                <Palette size={12} />
                <span>BG 🎨</span>
              </button>

              <button
                onClick={() => setActiveTab('gif')}
                className={`py-2 px-2 rounded-full text-[11px] font-sans font-semibold transition-all flex items-center justify-center gap-1 ${
                  activeTab === 'gif'
                    ? 'bg-[#542B38] text-[#FFF9F5] shadow-xs'
                    : 'text-[#542B38] hover:bg-[#FBE8EF]'
                }`}
              >
                <Film size={12} />
                <span>VIDEO 🎥</span>
              </button>

            </div>

            {/* Tab 1: Filters */}
            {activeTab === 'filter' && (
              <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-4">
                <FilterSelector
                  selectedFilter={session.filter}
                  onSelectFilter={setFilter}
                  samplePhotoUrl={session.photos[0]}
                />
              </div>
            )}

            {/* Tab 2: Frame Selection */}
            {activeTab === 'frame' && (
              <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-4">
                <h4 className="font-serif text-lg font-bold text-[#542B38]">
                  Swap Frame Overlay 🎀
                </h4>
                <p className="text-xs text-[#B96F83] font-sans">
                  Change your frame without losing your original photo captures.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1">
                  {activeFrames.map((frame) => (
                    <FrameCard
                      key={frame.id}
                      frame={frame}
                      isSelected={session.selectedFrame?.id === frame.id}
                      onSelect={setSelectedFrame}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Background Selector */}
            {activeTab === 'background' && (
              <BackgroundSelector
                currentBgColor={session.customBgColor}
                currentBgImage={session.customBgImage}
                onSelectColor={setCustomBgColor}
                onSelectImage={setCustomBgImage}
              />
            )}

            {/* Tab 4: GIF Feature */}
            {activeTab === 'gif' && (
              <GifControls
                settings={session.gifSettings}
                onChangeSettings={setGifSettings}
                gifUrl={session.finalGif}
                photos={session.photos}
                filter={session.filter}
                isProcessing={session.isProcessing}
              />
            )}

            {/* Bottom Action: Proceed to Download */}
            <button
              onClick={handleContinueToDownload}
              className="w-full py-4 px-8 rounded-full bg-[#F4C7D7] hover:bg-[#D99AAA] text-[#542B38] font-serif font-bold text-base tracking-wider uppercase transition-all duration-300 shadow-coquette-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 border border-[#D99AAA]/50"
            >
              <Sparkles size={18} />
              <span>CONTINUE TO DOWNLOAD →</span>
            </button>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};
