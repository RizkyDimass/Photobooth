import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { CategoryTabs } from '../components/photobooth/CategoryTabs';
import { FrameCard } from '../components/photobooth/FrameCard';
import { useFrames } from '../context/FrameContext';
import { usePhotoSession } from '../context/PhotoSessionContext';
import type { FrameCategory, Frame } from '../types';
import { BowDecoration } from '../components/common/BowDecoration';
import { ArrowRight } from 'lucide-react';

const CATEGORIES: FrameCategory[] = [
  'All',
  'Cute',
  'Coquette',
  'Pink',
  'Vintage',
  'Y2K',
  'Balletcore',
  'Love',
  'Birthday',
  'Minimal',
];

export const FrameSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const { getFramesByCategory } = useFrames();
  const { session, setSelectedFrame } = usePhotoSession();

  const [activeCategory, setActiveCategory] = useState<FrameCategory>('All');

  const filteredFrames = getFramesByCategory(activeCategory);

  const handleSelectFrame = (frame: Frame) => {
    setSelectedFrame(frame);
  };

  const handleContinue = () => {
    if (session.selectedFrame) {
      navigate('/booth');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#542B38]">
      <Header />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        
        {/* Page Header */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#B96F83] uppercase tracking-widest">
            <BowDecoration size={14} color="#542B38" />
            <span>STEP 01 OF 04</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#542B38]">
            Choose Your Frame 🎀
          </h1>
          <p className="text-sm font-sans text-[#542B38]/70">
            What's your vibe today? Pick your favorite physical frame overlay.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="max-w-4xl mx-auto">
          <CategoryTabs
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>

        {/* Frame Grid */}
        <div className="max-w-6xl mx-auto">
          {filteredFrames.length === 0 ? (
            <div className="py-16 text-center bg-[#FFFFFF] rounded-3xl border border-[#F4C7D7] p-8 space-y-3">
              <BowDecoration size={32} color="#B96F83" className="mx-auto" />
              <p className="font-serif text-xl font-bold text-[#542B38]">
                No frames yet ♡
              </p>
              <p className="text-xs font-sans text-[#B96F83]">
                Upload your first photobooth frame in admin to get started.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredFrames.map((frame) => (
                <FrameCard
                  key={frame.id}
                  frame={frame}
                  isSelected={session.selectedFrame?.id === frame.id}
                  onSelect={handleSelectFrame}
                />
              ))}
            </div>
          )}
        </div>

        {/* Floating / Sticky Bottom Bar */}
        <div className="sticky bottom-6 z-30 max-w-md mx-auto">
          <div className="bg-[#FFFFFF]/90 backdrop-blur-md p-3.5 rounded-full border border-[#F4C7D7] shadow-coquette-lg flex items-center justify-between gap-4">
            
            <div className="flex items-center gap-2 pl-3">
              <BowDecoration size={16} color="#542B38" />
              <div className="text-xs font-sans truncate">
                <span className="text-[#B96F83]">Selected: </span>
                <span className="font-bold text-[#542B38]">
                  {session.selectedFrame ? session.selectedFrame.name : 'None chosen'}
                </span>
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={!session.selectedFrame}
              className="py-2.5 px-6 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center gap-2 disabled:opacity-50 shrink-0"
            >
              <span>CONTINUE</span>
              <ArrowRight size={14} />
            </button>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
};
