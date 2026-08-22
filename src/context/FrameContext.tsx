import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Frame, FrameCategory } from '../types';
import { INITIAL_FRAMES } from '../data/sampleFrames';

interface FrameContextType {
  frames: Frame[];
  activeFrames: Frame[];
  getFrameById: (id: string) => Frame | undefined;
  addFrame: (frameData: Omit<Frame, 'id' | 'createdAt' | 'updatedAt'>) => Frame;
  updateFrame: (id: string, frameData: Partial<Frame>) => void;
  deleteFrame: (id: string) => void;
  toggleFrameStatus: (id: string) => void;
  getFramesByCategory: (category: FrameCategory) => Frame[];
}

const STORAGE_KEY = 'petite_photo_frames_v1';

const FrameContext = createContext<FrameContextType | undefined>(undefined);

export const FrameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [frames, setFrames] = useState<Frame[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading frames from storage', e);
    }
    return INITIAL_FRAMES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(frames));
    } catch (e) {
      console.error('Error saving frames to storage', e);
    }
  }, [frames]);

  const activeFrames = frames.filter((f) => f.status === 'active');

  const getFrameById = (id: string) => frames.find((f) => f.id === id);

  const addFrame = (frameData: Omit<Frame, 'id' | 'createdAt' | 'updatedAt'>): Frame => {
    const now = new Date().toISOString().split('T')[0];
    const newFrame: Frame = {
      ...frameData,
      id: `frame-${Date.now()}`,
      createdAt: now,
      updatedAt: now,
    };
    setFrames((prev) => [newFrame, ...prev]);
    return newFrame;
  };

  const updateFrame = (id: string, frameData: Partial<Frame>) => {
    const now = new Date().toISOString().split('T')[0];
    setFrames((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...frameData, updatedAt: now } : f))
    );
  };

  const deleteFrame = (id: string) => {
    setFrames((prev) => prev.filter((f) => f.id !== id));
  };

  const toggleFrameStatus = (id: string) => {
    setFrames((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, status: f.status === 'active' ? 'inactive' : 'active' }
          : f
      )
    );
  };

  const getFramesByCategory = (category: FrameCategory) => {
    if (category === 'All') return activeFrames;
    return activeFrames.filter((f) => f.category === category);
  };

  return (
    <FrameContext.Provider
      value={{
        frames,
        activeFrames,
        getFrameById,
        addFrame,
        updateFrame,
        deleteFrame,
        toggleFrameStatus,
        getFramesByCategory,
      }}
    >
      {children}
    </FrameContext.Provider>
  );
};

export const useFrames = () => {
  const context = useContext(FrameContext);
  if (!context) {
    throw new Error('useFrames must be used within a FrameProvider');
  }
  return context;
};
