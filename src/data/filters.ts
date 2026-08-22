import type { PhotoFilter } from '../types';

export const PHOTO_FILTERS: PhotoFilter[] = [
  {
    id: 'original',
    name: 'Original',
    cssFilter: 'none',
    previewBg: '#FFFFFF',
  },
  {
    id: 'soft',
    name: 'Soft',
    cssFilter: 'contrast(92%) brightness(105%) saturate(95%)',
    previewBg: '#FFF9F5',
  },
  {
    id: 'blush',
    name: 'Blush',
    cssFilter: 'contrast(98%) brightness(102%) saturate(110%) sepia(10%) hue-rotate(-10deg)',
    tintColor: 'rgba(244, 199, 215, 0.18)',
    tintOpacity: 0.18,
    previewBg: '#FBE8EF',
  },
  {
    id: 'film',
    name: 'Film',
    cssFilter: 'contrast(108%) brightness(96%) saturate(85%) sepia(15%)',
    previewBg: '#F4EAE1',
  },
  {
    id: 'vintage',
    name: 'Vintage',
    cssFilter: 'contrast(90%) brightness(100%) saturate(80%) sepia(35%) hue-rotate(-15deg)',
    tintColor: 'rgba(217, 154, 170, 0.15)',
    tintOpacity: 0.15,
    previewBg: '#F4DFD0',
  },
  {
    id: 'dreamy',
    name: 'Dreamy',
    cssFilter: 'brightness(108%) contrast(92%) saturate(105%) blur(0.3px)',
    tintColor: 'rgba(255, 235, 245, 0.25)',
    tintOpacity: 0.25,
    previewBg: '#FDECF4',
  },
  {
    id: 'warm',
    name: 'Warm',
    cssFilter: 'brightness(103%) contrast(102%) saturate(115%) sepia(20%)',
    previewBg: '#FFF3EA',
  },
  {
    id: 'cool',
    name: 'Cool',
    cssFilter: 'brightness(102%) contrast(105%) saturate(90%) hue-rotate(15deg)',
    previewBg: '#EAF3FF',
  },
  {
    id: 'bw',
    name: 'B&W',
    cssFilter: 'grayscale(100%) contrast(110%) brightness(100%)',
    previewBg: '#EAEAEA',
  },
  {
    id: 'pinkGlow',
    name: 'Pink Glow',
    cssFilter: 'contrast(102%) brightness(106%) saturate(120%)',
    tintColor: 'rgba(244, 199, 215, 0.28)',
    tintOpacity: 0.28,
    previewBg: '#F8D8E5',
  },
];
