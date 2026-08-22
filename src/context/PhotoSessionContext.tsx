import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Frame, FilterId, GifSettings, PhotoSession } from '../types';
import { INITIAL_FRAMES } from '../data/sampleFrames';
import { renderFinalPhotoStrip } from '../services/photoStripExporter';
import { generatePhotoGif } from '../services/gifService';
import { saveSessionRecord } from '../services/sessionHistoryService';

interface PhotoSessionContextType {
  session: PhotoSession;
  setSelectedFrame: (frame: Frame | null) => void;
  setTimer: (timer: 3 | 5 | 10) => void;
  setFilter: (filter: FilterId) => void;
  setGifSettings: (settings: Partial<GifSettings>) => void;
  setCustomBgColor: (color: string) => void;
  setCustomBgImage: (imgUrl: string | null) => void;
  saveCapturedPhoto: (photoDataUrl: string, index: number) => void;
  retakeSinglePhoto: (index: number) => void;
  retakeTargetIndex: number | null;
  clearRetakeTarget: () => void;
  generateFinalOutputs: () => Promise<void>;
  resetSession: () => void;
  isCompleted: boolean;
}

const PhotoSessionContext = createContext<PhotoSessionContextType | undefined>(undefined);

const DEFAULT_SESSION: PhotoSession = {
  selectedFrame: INITIAL_FRAMES[0],
  customBgColor: INITIAL_FRAMES[0]?.bgColor || '#FFF9F5',
  customBgImage: null,
  timer: 3,
  photos: [null, null, null],
  originalPhotos: [null, null, null],
  filter: 'original',
  gifSettings: {
    speed: 'normal',
    transition: 'fade',
  },
  finalPhotoStrip: null,
  finalGif: null,
  isProcessing: false,
};

export const PhotoSessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<PhotoSession>(DEFAULT_SESSION);
  const [retakeTargetIndex, setRetakeTargetIndex] = useState<number | null>(null);

  const setSelectedFrame = (frame: Frame | null) => {
    setSession((prev) => ({
      ...prev,
      selectedFrame: frame,
      customBgColor: frame?.bgColor || prev.customBgColor || '#FFF9F5',
      customBgImage: frame?.bgImage || null,
    }));
  };

  const setTimer = (timer: 3 | 5 | 10) => {
    setSession((prev) => ({ ...prev, timer }));
  };

  const setFilter = (filter: FilterId) => {
    setSession((prev) => ({ ...prev, filter }));
  };

  const setGifSettings = (settings: Partial<GifSettings>) => {
    setSession((prev) => ({
      ...prev,
      gifSettings: { ...prev.gifSettings, ...settings },
    }));
  };

  const setCustomBgColor = (color: string) => {
    setSession((prev) => ({ ...prev, customBgColor: color }));
  };

  const setCustomBgImage = (imgUrl: string | null) => {
    setSession((prev) => ({ ...prev, customBgImage: imgUrl }));
  };

  const saveCapturedPhoto = (photoDataUrl: string, index: number) => {
    setSession((prev) => {
      const newOriginals = [...prev.originalPhotos];
      newOriginals[index] = photoDataUrl;

      const newPhotos = [...prev.photos];
      newPhotos[index] = photoDataUrl;

      return {
        ...prev,
        originalPhotos: newOriginals,
        photos: newPhotos,
      };
    });
    if (retakeTargetIndex === index) {
      setRetakeTargetIndex(null);
    }
  };

  const retakeSinglePhoto = (index: number) => {
    setRetakeTargetIndex(index);
  };

  const clearRetakeTarget = () => {
    setRetakeTargetIndex(null);
  };

  // Re-generate final photo strip and GIF when photos, frame, filter, background, or GIF settings change
  const generateFinalOutputs = async () => {
    if (!session.originalPhotos.every((p) => Boolean(p))) {
      return;
    }

    setSession((prev) => ({ ...prev, isProcessing: true }));

    try {
      // 1. Render photo strip PNG
      const photoStripUrl = await renderFinalPhotoStrip(
        session.originalPhotos,
        session.selectedFrame,
        session.filter,
        session.customBgColor,
        session.customBgImage
      );

      // 2. Generate animated GIF
      const gifUrl = await generatePhotoGif(
        session.originalPhotos.filter((p): p is string => Boolean(p)),
        session.gifSettings
      );

      // Auto save completed photobooth session to admin gallery history
      saveSessionRecord({
        id: `session-${Date.now()}`,
        createdAt: new Date().toISOString(),
        frameId: session.selectedFrame?.id || 'default',
        frameName: session.selectedFrame?.name || 'MI BOOTH Studio',
        photos: session.originalPhotos,
        photoStripUrl,
        filter: session.filter,
        customBgColor: session.customBgColor,
      });

      setSession((prev) => ({
        ...prev,
        finalPhotoStrip: photoStripUrl,
        finalGif: gifUrl,
        isProcessing: false,
      }));
    } catch (e) {
      console.error('Error rendering outputs:', e);
      setSession((prev) => ({ ...prev, isProcessing: false }));
    }
  };

  const resetSession = () => {
    setSession({
      ...DEFAULT_SESSION,
      selectedFrame: session.selectedFrame || INITIAL_FRAMES[0],
      customBgColor: session.selectedFrame?.bgColor || '#FFF9F5',
    });
    setRetakeTargetIndex(null);
  };

  const isCompleted = session.originalPhotos.every((p) => Boolean(p));

  // Automatically update final strip when filter, selectedFrame, or background changes after captures
  useEffect(() => {
    if (isCompleted) {
      generateFinalOutputs();
    }
  }, [
    session.filter,
    session.selectedFrame,
    session.customBgColor,
    session.customBgImage,
    session.gifSettings.speed,
    session.gifSettings.transition,
  ]);

  return (
    <PhotoSessionContext.Provider
      value={{
        session,
        setSelectedFrame,
        setTimer,
        setFilter,
        setGifSettings,
        setCustomBgColor,
        setCustomBgImage,
        saveCapturedPhoto,
        retakeSinglePhoto,
        retakeTargetIndex,
        clearRetakeTarget,
        generateFinalOutputs,
        resetSession,
        isCompleted,
      }}
    >
      {children}
    </PhotoSessionContext.Provider>
  );
};

export const usePhotoSession = () => {
  const context = useContext(PhotoSessionContext);
  if (!context) {
    throw new Error('usePhotoSession must be used within a PhotoSessionProvider');
  }
  return context;
};
