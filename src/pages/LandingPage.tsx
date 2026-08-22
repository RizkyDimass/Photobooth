import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { BowDecoration } from '../components/common/BowDecoration';
import { PhotoStripPreview } from '../components/photobooth/PhotoStripPreview';
import { useFrames } from '../context/FrameContext';
import { FrameCard } from '../components/photobooth/FrameCard';
import { Camera, ArrowRight, Heart } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { activeFrames } = useFrames();

  // Pick top 3 frames for physical showcase mockups
  const sampleFrame1 = activeFrames[0] || null;
  const sampleFrame2 = activeFrames[1] || null;
  const sampleFrame3 = activeFrames[2] || null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#542B38]">
      <Header />

      <main className="flex-1 space-y-24 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        {/* HERO SECTION */}
        <section className="relative pt-6 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Hero Text */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            
            {/* Small Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] text-[#B96F83] text-xs font-sans font-semibold tracking-widest uppercase shadow-xs">
              <BowDecoration size={14} color="#542B38" />
              <span>A LITTLE PHOTO MOMENT</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#542B38] leading-[1.1]">
              Take Cute Pictures <br />
              <span className="italic font-normal text-[#B96F83] font-display">
                & Keep The Moment.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#542B38]/80 font-sans max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Pick your frame, strike a pose, and turn your little moment into something worth keeping. Korean & Japanese coquette aesthetic digital photobooth.
            </p>

            {/* CTA Group */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/frames"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#F4C7D7] hover:bg-[#D99AAA] text-[#542B38] font-serif font-bold text-lg tracking-wider transition-all duration-300 shadow-coquette-lg hover:-translate-y-1 border border-[#D99AAA]/50"
              >
                <Camera size={20} />
                <span>START PHOTOBOTH 🎀</span>
              </Link>

              <span className="text-xs font-sans text-[#B96F83] tracking-wide flex items-center gap-1.5">
                <Heart size={12} className="fill-[#B96F83]" /> No account needed
              </span>
            </div>

          </div>

          {/* Hero Visual: Rotated Physical Photo Strips Mockup */}
          <div className="flex-1 relative w-full flex items-center justify-center pt-8 lg:pt-0">
            <div className="relative w-full max-w-lg h-[460px] flex items-center justify-center">
              
              {/* Left Photo Strip (-5deg) */}
              <div className="absolute left-2 sm:left-6 top-8 z-10 -rotate-6 transform hover:rotate-0 hover:z-30 transition-transform duration-500">
                <PhotoStripPreview
                  photos={[null, null, null]}
                  frame={sampleFrame1}
                  rotation=""
                  className="scale-90"
                />
              </div>

              {/* Center Photo Strip (1deg) */}
              <div className="absolute z-20 rotate-1 transform hover:scale-105 transition-transform duration-500 shadow-coquette-lg">
                <PhotoStripPreview
                  photos={[null, null, null]}
                  frame={sampleFrame2}
                  rotation=""
                />
              </div>

              {/* Right Photo Strip (5deg) */}
              <div className="absolute right-2 sm:right-6 top-10 z-10 rotate-6 transform hover:rotate-0 hover:z-30 transition-transform duration-500">
                <PhotoStripPreview
                  photos={[null, null, null]}
                  frame={sampleFrame3}
                  rotation=""
                  className="scale-90"
                />
              </div>

            </div>
          </div>

        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="py-12 border-t border-[#F4C7D7]/40 space-y-12">
          
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <div className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#B96F83] uppercase tracking-widest">
              <BowDecoration size={14} color="#542B38" />
              <span>HOW IT WORKS</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#542B38]">
              Four Simple Steps To Pure Joy 🎀
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Step 1 */}
            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#F4C7D7] shadow-coquette flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-transform">
              <div className="space-y-2">
                <span className="font-serif text-3xl font-bold text-[#D99AAA]">01</span>
                <h3 className="font-serif text-xl font-bold text-[#542B38]">Pick Your Frame</h3>
                <p className="text-xs font-sans text-[#542B38]/70 leading-relaxed">
                  Choose your favorite little frame from our coquette & vintage collection.
                </p>
              </div>
              <div className="text-right text-xs font-serif italic text-[#B96F83]">
                Coquette, Vintage, Balletcore ♡
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#F4C7D7] shadow-coquette flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-transform">
              <div className="space-y-2">
                <span className="font-serif text-3xl font-bold text-[#D99AAA]">02</span>
                <h3 className="font-serif text-xl font-bold text-[#542B38]">Strike A Pose</h3>
                <p className="text-xs font-sans text-[#542B38]/70 leading-relaxed">
                  Take 3 photos with your friends with 3s, 5s, or 10s custom countdown.
                </p>
              </div>
              <div className="text-right text-xs font-serif italic text-[#B96F83]">
                Snap 3 cute poses ♡
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#F4C7D7] shadow-coquette flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-transform">
              <div className="space-y-2">
                <span className="font-serif text-3xl font-bold text-[#D99AAA]">03</span>
                <h3 className="font-serif text-xl font-bold text-[#542B38]">Make It Yours</h3>
                <p className="text-xs font-sans text-[#542B38]/70 leading-relaxed">
                  Apply soft blush filters and turn your 3 photos into an animated GIF.
                </p>
              </div>
              <div className="text-right text-xs font-serif italic text-[#B96F83]">
                Blush filters & GIF ♡
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#F4C7D7] shadow-coquette flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-transform">
              <div className="space-y-2">
                <span className="font-serif text-3xl font-bold text-[#D99AAA]">04</span>
                <h3 className="font-serif text-xl font-bold text-[#542B38]">Keep The Moment</h3>
                <p className="text-xs font-sans text-[#542B38]/70 leading-relaxed">
                  Download high-res photo strip PNG and animated GIF to share with anyone.
                </p>
              </div>
              <div className="text-right text-xs font-serif italic text-[#B96F83]">
                Download & share ♡
              </div>
            </div>

          </div>

        </section>

        {/* FRAME SHOWCASE SECTION */}
        <section className="py-12 border-t border-[#F4C7D7]/40 space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <div className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#B96F83] uppercase tracking-widest">
                <BowDecoration size={14} color="#542B38" />
                <span>PICK YOUR VIBE 🎀</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#542B38]">
                Featured Photobooth Frames
              </h2>
            </div>

            <Link
              to="/frames"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] font-medium text-xs tracking-wider transition-colors border border-[#F4C7D7]"
            >
              <span>SEE ALL FRAMES</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {activeFrames.slice(0, 4).map((frame) => (
              <FrameCard
                key={frame.id}
                frame={frame}
                isSelected={false}
                onSelect={() => {}}
              />
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};
