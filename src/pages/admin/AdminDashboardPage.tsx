import React from 'react';
import { Link } from 'react-router-dom';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { useFrames } from '../../context/FrameContext';
import { BowDecoration } from '../../components/common/BowDecoration';
import { Image as ImageIcon, CheckCircle, Camera, Film, Plus, Sparkles, TrendingUp } from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { frames, activeFrames } = useFrames();

  // Simulated metrics
  const totalFrames = frames.length;
  const activeCount = activeFrames.length;
  const totalSessions = 142;
  const totalPhotos = 426;
  const totalGifs = 128;

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex text-[#542B38]">
      <AdminSidebar />

      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#F4C7D7]/40 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <BowDecoration size={18} color="#542B38" />
              <h1 className="font-serif text-3xl font-bold text-[#542B38]">
                Studio Overview
              </h1>
            </div>
            <p className="text-xs font-sans text-[#B96F83] mt-1">
              Real-time metrics & frame management for PETITE PHOTO.
            </p>
          </div>

          <Link
            to="/admin/frames/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-sm"
          >
            <Plus size={16} />
            <span>+ ADD NEW FRAME</span>
          </Link>
        </div>

        {/* 5 Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-2">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">Total Frames</span>
              <ImageIcon size={18} />
            </div>
            <p className="font-serif text-3xl font-bold text-[#542B38]">{totalFrames}</p>
            <span className="text-[10px] font-sans text-[#B96F83]">All frame presets</span>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-2">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">Active Frames</span>
              <CheckCircle size={18} />
            </div>
            <p className="font-serif text-3xl font-bold text-[#542B38]">{activeCount}</p>
            <span className="text-[10px] font-sans text-[#B96F83]">Visible to customers</span>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-2">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">Sessions</span>
              <Sparkles size={18} />
            </div>
            <p className="font-serif text-3xl font-bold text-[#542B38]">{totalSessions}</p>
            <span className="text-[10px] font-sans text-[#B96F83]">Total customer visits</span>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-2">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">Photos Taken</span>
              <Camera size={18} />
            </div>
            <p className="font-serif text-3xl font-bold text-[#542B38]">{totalPhotos}</p>
            <span className="text-[10px] font-sans text-[#B96F83]">Captured photos</span>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-2">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">GIFs Created</span>
              <Film size={18} />
            </div>
            <p className="font-serif text-3xl font-bold text-[#542B38]">{totalGifs}</p>
            <span className="text-[10px] font-sans text-[#B96F83]">Animated memories</span>
          </div>

        </div>

        {/* Usage Trend Summary */}
        <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#542B38]">Popular Frame Categories</h3>
              <p className="text-xs font-sans text-[#B96F83]">Gen Z design popularity breakdown</p>
            </div>
            <span className="text-xs font-sans bg-[#FBE8EF] px-3 py-1 rounded-full text-[#B96F83] border border-[#F4C7D7] flex items-center gap-1">
              <TrendingUp size={12} /> Coquette Top #1
            </span>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs font-sans mb-1 font-semibold">
                <span>Coquette / Pink Ribbon</span>
                <span>45%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#FBE8EF] overflow-hidden">
                <div className="h-full bg-[#542B38] rounded-full w-[45%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-sans mb-1 font-semibold">
                <span>Love Letter & Romantic</span>
                <span>28%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#FBE8EF] overflow-hidden">
                <div className="h-full bg-[#D99AAA] rounded-full w-[28%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-sans mb-1 font-semibold">
                <span>Vintage & Balletcore</span>
                <span>27%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#FBE8EF] overflow-hidden">
                <div className="h-full bg-[#B96F83] rounded-full w-[27%]" />
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};
