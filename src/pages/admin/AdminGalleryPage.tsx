import React, { useState, useEffect } from 'react';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import {
  getSavedSessions,
  deleteSessionRecord,
  clearAllSessionRecords,
} from '../../services/sessionHistoryService';
import type { PhotoboothSessionRecord } from '../../types';
import { BowDecoration } from '../../components/common/BowDecoration';
import {
  Camera,
  Download,
  Trash2,
  Calendar,
  Sparkles,
  Search,
  Filter as FilterIcon,
  Image as ImageIcon,
} from 'lucide-react';
import { Toast } from '../../components/common/Toast';

export const AdminGalleryPage: React.FC = () => {
  const [sessions, setSessions] = useState<PhotoboothSessionRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setSessions(getSavedSessions());
  }, []);

  const handleDeleteSession = (id: string) => {
    const updated = deleteSessionRecord(id);
    setSessions(updated);
    setToastMessage('Session record deleted successfully 🗑️');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear ALL photobooth session records?')) {
      clearAllSessionRecords();
      setSessions([]);
      setToastMessage('All session history cleared 🧹');
    }
  };

  const handleDownloadStrip = (sessionRec: PhotoboothSessionRecord) => {
    if (!sessionRec.photoStripUrl) return;
    const link = document.createElement('a');
    link.href = sessionRec.photoStripUrl;
    link.download = `mi-booth-admin-strip-${sessionRec.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMessage(`Downloaded Photo Strip for ${sessionRec.id} 🎀`);
  };

  const handleDownloadPose = (photoSrc: string | null, poseIndex: number, sessionId: string) => {
    if (!photoSrc) return;
    const link = document.createElement('a');
    link.href = photoSrc;
    link.download = `mi-booth-pose-0${poseIndex + 1}-${sessionId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMessage(`Downloaded Pose 0${poseIndex + 1} 📸`);
  };

  // Filter & search processing
  const filteredSessions = sessions.filter((s) => {
    const matchesSearch =
      s.frameName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.createdAt.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = selectedFilter === 'All' || s.frameName.includes(selectedFilter);
    return matchesSearch && matchesFilter;
  });

  const totalPhotosCount = sessions.reduce(
    (acc, s) => acc + s.photos.filter(Boolean).length,
    0
  );

  return (
    <div className="min-h-screen flex bg-[#FFF9F5] text-[#542B38]">
      <AdminSidebar activeTab="gallery" />

      <main className="flex-1 p-6 lg:p-10 space-y-8 overflow-y-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F4C7D7]/50 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] text-[#B96F83] text-xs font-sans font-semibold tracking-widest uppercase mb-1">
              <BowDecoration size={14} color="#542B38" />
              <span>STUDIO PHOTOBOOTH GALLERY</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#542B38]">
              All Photobooth Sessions 📸
            </h1>
            <p className="text-xs sm:text-sm font-sans text-[#B96F83] mt-0.5">
              View and download every photo strip and raw photo pose captured by users.
            </p>
          </div>

          <button
            onClick={handleClearAll}
            disabled={sessions.length === 0}
            className="self-start sm:self-auto py-2.5 px-5 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] text-xs font-sans font-semibold border border-[#F4C7D7] transition-all flex items-center gap-1.5 disabled:opacity-40"
          >
            <Trash2 size={14} className="text-[#B96F83]" />
            <span>Clear Gallery History</span>
          </button>
        </div>

        {/* Top 3 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-1">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">
                Total Sessions
              </span>
              <Camera size={18} />
            </div>
            <p className="font-serif text-3xl font-bold text-[#542B38]">
              {sessions.length}
            </p>
            <p className="text-[11px] font-sans text-[#B96F83]">
              Photobooth sessions recorded
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-1">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">
                Total Pose Photos
              </span>
              <ImageIcon size={18} />
            </div>
            <p className="font-serif text-3xl font-bold text-[#542B38]">
              {totalPhotosCount}
            </p>
            <p className="text-[11px] font-sans text-[#B96F83]">
              Raw photo captures saved
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-1">
            <div className="flex items-center justify-between text-[#B96F83]">
              <span className="text-xs font-sans font-semibold uppercase tracking-wider">
                Top Frame
              </span>
              <Sparkles size={18} />
            </div>
            <p className="font-serif text-2xl font-bold text-[#542B38] truncate">
              {sessions[0]?.frameName || 'Flower Garden 🌸'}
            </p>
            <p className="text-[11px] font-sans text-[#B96F83]">
              Most chosen by users
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FFFFFF] p-4 rounded-2xl border border-[#F4C7D7] shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B96F83]" />
              <input
                type="text"
                placeholder="Search by frame, ID, date..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#FFF9F5] border border-[#F4C7D7] rounded-xl text-xs text-[#542B38] placeholder-[#B96F83]/70 focus:outline-none focus:ring-2 focus:ring-[#D99AAA]"
              />
            </div>

            {/* Frame Filter Select Dropdown */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              <FilterIcon size={14} className="text-[#B96F83] shrink-0" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="w-full sm:w-auto py-2 px-3 bg-[#FFF9F5] border border-[#F4C7D7] rounded-xl text-xs text-[#542B38] focus:outline-none focus:ring-2 focus:ring-[#D99AAA]"
              >
                <option value="All">All Frame Presets</option>
                <option value="Flower Garden">Flower Garden 🌸</option>
                <option value="Bunny Party">Bunny Party 🐰</option>
                <option value="Starry Night">Starry Night ⭐</option>
                <option value="Cherry Kiss">Cherry Kiss 🍒</option>
                <option value="Coquette Bow">Coquette Bow 🎀</option>
                <option value="Y2K Sparkle">Y2K Sparkle 💖</option>
              </select>
            </div>
          </div>

          <div className="text-xs font-sans text-[#B96F83]">
            Showing <strong className="text-[#542B38]">{filteredSessions.length}</strong> of {sessions.length} sessions
          </div>
        </div>

        {/* Sessions Gallery Cards Grid */}
        {filteredSessions.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-3xl p-12 text-center border border-[#F4C7D7] space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] flex items-center justify-center mx-auto text-[#542B38]">
              <BowDecoration size={24} color="#542B38" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#542B38]">
              No Photobooth Sessions Found
            </h3>
            <p className="text-xs text-[#B96F83] font-sans max-w-sm mx-auto">
              When users take photos in your photobooth studio, their complete photo strips & raw pose photos will appear here automatically!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredSessions.map((sessionRec) => {
              const dateStr = new Date(sessionRec.createdAt).toLocaleString('en-US', {
                dateStyle: 'medium',
                timeStyle: 'short',
              });

              return (
                <div
                  key={sessionRec.id}
                  className="bg-[#FFFFFF] rounded-3xl p-5 border border-[#F4C7D7] shadow-coquette flex flex-col justify-between space-y-4 hover:shadow-coquette-lg transition-all"
                >
                  {/* Card Header Info */}
                  <div className="flex items-start justify-between border-b border-[#F4C7D7]/40 pb-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-base font-bold text-[#542B38]">
                          {sessionRec.frameName}
                        </span>
                        <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#FBE8EF] text-[#B96F83] border border-[#F4C7D7] uppercase">
                          {sessionRec.filter} filter
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] font-sans text-[#B96F83]">
                        <Calendar size={12} />
                        <span>{dateStr}</span>
                        <span>•</span>
                        <span className="font-mono text-[10px] text-[#542B38]/70">{sessionRec.id}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteSession(sessionRec.id)}
                      className="p-2 rounded-full hover:bg-[#FBE8EF] text-[#B96F83] hover:text-[#542B38] transition-colors"
                      title="Delete Session Log"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* 3 Raw Poses Gallery Thumbnails */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-sans font-semibold text-[#B96F83] uppercase tracking-wider block">
                      Raw Pose Captures (No Frame)
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {sessionRec.photos.map((photoSrc, idx) => (
                        <div
                          key={idx}
                          className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#FFF9F5] border border-[#F4C7D7]/60 shadow-xs group"
                        >
                          {photoSrc ? (
                            <>
                              <img
                                src={photoSrc}
                                alt={`Pose ${idx + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <button
                                onClick={() => handleDownloadPose(photoSrc, idx, sessionRec.id)}
                                className="absolute inset-0 bg-[#542B38]/70 backdrop-blur-xs text-[#FFF9F5] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1 text-[10px] font-sans font-bold"
                              >
                                <Download size={12} />
                                <span>Pose #{idx + 1}</span>
                              </button>
                            </>
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[9px] text-[#B96F83]">
                              Slot #{idx + 1}
                            </div>
                          )}
                          <div className="absolute top-1 left-1 bg-[#542B38] text-[#FFF9F5] px-1.5 py-0.5 rounded-full text-[8px] font-sans font-bold">
                            #{idx + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="pt-2 flex items-center justify-between border-t border-[#F4C7D7]/40 gap-3">
                    {sessionRec.photoStripUrl ? (
                      <button
                        onClick={() => handleDownloadStrip(sessionRec)}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#F4C7D7] hover:bg-[#D99AAA] text-[#542B38] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-xs flex items-center justify-center gap-1.5 border border-[#D99AAA]/50"
                      >
                        <Download size={14} />
                        <span>Download Photo Strip PNG</span>
                      </button>
                    ) : (
                      <span className="text-[11px] font-sans text-[#B96F83]">
                        No Strip PNG Cached
                      </span>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </main>

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  );
};
