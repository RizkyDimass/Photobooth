import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { useFrames } from '../../context/FrameContext';
import type { FrameCategory } from '../../types';
import { Upload, ArrowLeft, Save, Sparkles } from 'lucide-react';
import { generateFrameSvg } from '../../utils/frameGenerator';
import { Toast } from '../../components/common/Toast';

const CATEGORIES: FrameCategory[] = [
  'Coquette',
  'Pink',
  'Vintage',
  'Y2K',
  'Balletcore',
  'Love',
  'Birthday',
  'Minimal',
];

export const AdminFrameFormPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { getFrameById, addFrame, updateFrame } = useFrames();

  const isEditing = Boolean(id);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<FrameCategory>('Coquette');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'active' | 'inactive'>('active');
  const [imageUrl, setImageUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isEditing && id) {
      const existing = getFrameById(id);
      if (existing) {
        setName(existing.name);
        setCategory(existing.category);
        setDescription(existing.description);
        setStatus(existing.status);
        setImageUrl(existing.imageUrl);
        setThumbnailUrl(existing.thumbnailUrl);
      }
    }
  }, [id, isEditing, getFrameById]);

  // File upload handler (reads PNG to Data URL)
  const handleImageUpload = (file: File) => {
    if (!file.type.includes('image')) {
      alert('Please upload an image file (PNG recommended for transparency).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setImageUrl(result);
        setThumbnailUrl(result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Generate dynamic custom SVG frame if no file uploaded
  const handleGenerateCustomSvg = () => {
    const generated = generateFrameSvg({
      id: `custom-${Date.now()}`,
      name: name || 'Custom Studio Frame',
      category: category,
      mainColor: '#542B38',
      borderColor: '#D99AAA',
      accentColor: '#B96F83',
      bgFill: '#FFF9F5',
      decorType: category === 'Coquette' ? 'bows' : category === 'Love' ? 'hearts' : 'pearls',
      brandText: name || 'PETITE PHOTO',
      subText: 'custom studio edition',
    });
    setImageUrl(generated);
    setThumbnailUrl(generated);
    setToastMessage('Generated custom transparent frame overlay 🎀');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalImage = imageUrl || generateFrameSvg({
      id: `frame-${Date.now()}`,
      name: name || 'New Frame',
      category: category,
      mainColor: '#542B38',
      borderColor: '#D99AAA',
      accentColor: '#B96F83',
      bgFill: '#FFF9F5',
      decorType: 'bows',
      brandText: name || 'PETITE PHOTO',
    });

    if (isEditing && id) {
      updateFrame(id, {
        name,
        category,
        description,
        status,
        imageUrl: finalImage,
        thumbnailUrl: thumbnailUrl || finalImage,
      });
      setToastMessage('Frame updated successfully 🎀');
    } else {
      addFrame({
        name: name || 'Untitled Frame',
        category,
        description: description || 'Cute photobooth frame overlay.',
        status,
        imageUrl: finalImage,
        thumbnailUrl: thumbnailUrl || finalImage,
      });
      setToastMessage('Frame created successfully 🎀');
    }

    setTimeout(() => {
      navigate('/admin/frames');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex text-[#542B38]">
      <AdminSidebar />

      <main className="flex-1 p-8 space-y-8 overflow-y-auto max-w-4xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F4C7D7]/40 pb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin/frames')}
              className="p-2 rounded-full bg-[#FFFFFF] border border-[#F4C7D7] hover:bg-[#FBE8EF] transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="font-serif text-3xl font-bold text-[#542B38]">
                {isEditing ? 'Edit Frame' : 'Add New Frame'}
              </h1>
              <p className="text-xs font-sans text-[#B96F83]">
                {isEditing ? 'Update frame parameters & image' : 'Upload custom transparent PNG frame'}
              </p>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#F4C7D7] shadow-coquette space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Inputs */}
            <div className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-xs font-sans font-semibold text-[#542B38] block">
                  Frame Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Baby Pink Bow"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9F5] border border-[#F4C7D7] text-xs font-sans text-[#542B38] focus:outline-none focus:ring-2 focus:ring-[#542B38]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-sans font-semibold text-[#542B38] block">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as FrameCategory)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9F5] border border-[#F4C7D7] text-xs font-sans text-[#542B38] focus:outline-none focus:ring-2 focus:ring-[#542B38]"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-sans font-semibold text-[#542B38] block">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short aesthetic description of the frame style..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9F5] border border-[#F4C7D7] text-xs font-sans text-[#542B38] focus:outline-none focus:ring-2 focus:ring-[#542B38]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-sans font-semibold text-[#542B38] block">
                  Status
                </label>
                <div className="flex items-center gap-4 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-sans">
                    <input
                      type="radio"
                      name="status"
                      value="active"
                      checked={status === 'active'}
                      onChange={() => setStatus('active')}
                      className="text-[#542B38] focus:ring-[#542B38]"
                    />
                    <span>Active (Visible on Website)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-sans">
                    <input
                      type="radio"
                      name="status"
                      value="inactive"
                      checked={status === 'inactive'}
                      onChange={() => setStatus('inactive')}
                      className="text-[#542B38] focus:ring-[#542B38]"
                    />
                    <span>Inactive (Draft)</span>
                  </label>
                </div>
              </div>

            </div>

            {/* Right Column: Upload Dropzone & Preview */}
            <div className="space-y-3">
              <label className="text-xs font-sans font-semibold text-[#542B38] block">
                Frame Image Overlay (Transparent PNG)
              </label>

              <div className="border-2 border-dashed border-[#F4C7D7] rounded-3xl p-6 bg-[#FFF9F5] text-center space-y-3 flex flex-col items-center justify-center min-h-[240px]">
                {imageUrl ? (
                  <div className="relative w-32 h-64 bg-[#FFFFFF] p-2 rounded-xl border border-[#F4C7D7] shadow-inner">
                    <img
                      src={imageUrl}
                      alt="Frame preview"
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <>
                    <Upload size={32} className="text-[#B96F83]" />
                    <p className="text-xs font-sans text-[#542B38]">
                      Drag & Drop transparent PNG frame here
                    </p>
                  </>
                )}

                <label className="cursor-pointer px-4 py-2 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] text-xs font-semibold border border-[#F4C7D7] transition-colors inline-block">
                  <span>Choose PNG File</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleImageUpload(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={handleGenerateCustomSvg}
                  className="text-xs font-sans text-[#B96F83] hover:text-[#542B38] underline flex items-center justify-center gap-1 mx-auto"
                >
                  <Sparkles size={12} />
                  <span>Generate Crisp Coquette SVG Overlay</span>
                </button>
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-[#F4C7D7]/40 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/admin/frames')}
              className="py-2.5 px-6 rounded-full bg-[#FBE8EF] hover:bg-[#F4C7D7] text-[#542B38] font-sans text-xs font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2.5 px-8 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center gap-2"
            >
              <Save size={14} />
              <span>SAVE FRAME</span>
            </button>
          </div>

        </form>

      </main>

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </div>
  );
};
