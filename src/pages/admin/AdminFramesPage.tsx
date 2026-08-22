import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { useFrames } from '../../context/FrameContext';
import { BowDecoration } from '../../components/common/BowDecoration';
import { Plus, Edit2, Trash2, Power } from 'lucide-react';
import { Toast } from '../../components/common/Toast';

export const AdminFramesPage: React.FC = () => {
  const { frames, deleteFrame, toggleFrameStatus } = useFrames();

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteFrame(id);
      setToastMessage(`Frame "${name}" deleted successfully 🎀`);
    }
  };

  const handleToggle = (id: string, name: string) => {
    toggleFrameStatus(id);
    setToastMessage(`Frame status updated for "${name}" 🎀`);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex text-[#542B38]">
      <AdminSidebar />

      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F4C7D7]/40 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <BowDecoration size={18} color="#542B38" />
              <h1 className="font-serif text-3xl font-bold text-[#542B38]">
                Frames Management
              </h1>
            </div>
            <p className="text-xs font-sans text-[#B96F83] mt-1">
              Upload, edit, activate or deactivate photobooth PNG frame overlays.
            </p>
          </div>

          <Link
            to="/admin/frames/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-sm"
          >
            <Plus size={16} />
            <span>+ ADD FRAME</span>
          </Link>
        </div>

        {/* Frames Table Container */}
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#F4C7D7] shadow-coquette overflow-hidden">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FBE8EF]/60 border-b border-[#F4C7D7] text-[11px] font-sans font-bold text-[#542B38] uppercase tracking-wider">
                  <th className="py-4 px-6">Preview</th>
                  <th className="py-4 px-6">Name</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Created</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4C7D7]/40 text-xs font-sans">
                {frames.map((frame) => {
                  const isActive = frame.status === 'active';
                  return (
                    <tr key={frame.id} className="hover:bg-[#FFF9F5]/80 transition-colors">
                      
                      {/* Preview */}
                      <td className="py-3 px-6">
                        <div className="w-10 h-20 bg-[#FFF9F5] border border-[#F4C7D7] rounded-lg p-1 flex items-center justify-center">
                          <img
                            src={frame.thumbnailUrl || frame.imageUrl}
                            alt={frame.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </td>

                      {/* Name */}
                      <td className="py-3 px-6">
                        <span className="font-serif font-bold text-sm text-[#542B38] block">
                          {frame.name}
                        </span>
                        <span className="text-[10px] text-[#B96F83] line-clamp-1">
                          {frame.description}
                        </span>
                      </td>

                      {/* Category */}
                      <td className="py-3 px-6">
                        <span className="px-2.5 py-1 rounded-full bg-[#FBE8EF] text-[#B96F83] border border-[#F4C7D7] text-[10px] font-semibold">
                          {frame.category}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-6">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            isActive
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-rose-100 text-rose-800 border border-rose-300'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isActive ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          {frame.status}
                        </span>
                      </td>

                      {/* Created Date */}
                      <td className="py-3 px-6 text-[#542B38]/70">
                        {frame.createdAt}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          
                          {/* Edit */}
                          <Link
                            to={`/admin/frames/${frame.id}/edit`}
                            className="p-2 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] transition-colors"
                            title="Edit Frame"
                          >
                            <Edit2 size={14} />
                          </Link>

                          {/* Toggle Active / Deactivate */}
                          <button
                            onClick={() => handleToggle(frame.id, frame.name)}
                            className={`p-2 rounded-full transition-colors ${
                              isActive
                                ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                                : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                            }`}
                            title={isActive ? 'Deactivate Frame' : 'Activate Frame'}
                          >
                            <Power size={14} />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(frame.id, frame.name)}
                            className="p-2 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors"
                            title="Delete Frame"
                          >
                            <Trash2 size={14} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>

      </main>

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  );
};
