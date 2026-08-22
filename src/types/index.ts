export type FrameCategory = 
  | 'All'
  | 'Cute'
  | 'Coquette'
  | 'Pink'
  | 'Vintage'
  | 'Y2K'
  | 'Balletcore'
  | 'Love'
  | 'Birthday'
  | 'Minimal';

export interface Frame {
  id: string;
  name: string;
  category: FrameCategory;
  imageUrl: string; // Transparent PNG data URL or URL
  thumbnailUrl: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  bgColor?: string;
  bgImage?: string;
  textColor?: string;
  details?: string;
  brandText?: string;
}

export type FilterId = 
  | 'original'
  | 'soft'
  | 'blush'
  | 'film'
  | 'vintage'
  | 'dreamy'
  | 'warm'
  | 'cool'
  | 'bw'
  | 'pinkGlow';

export interface PhotoFilter {
  id: FilterId;
  name: string;
  cssFilter: string;
  tintColor?: string;
  tintOpacity?: number;
  previewBg?: string;
}

export interface GifSettings {
  speed: 'slow' | 'normal' | 'fast'; // slow: 800ms, normal: 400ms, fast: 200ms
  transition: 'none' | 'fade' | 'slide';
}

export interface PhotoSession {
  selectedFrame: Frame | null;
  customBgColor?: string;
  customBgImage?: string | null;
  timer: 3 | 5 | 10;
  photos: (string | null)[]; // 3 photos processed with current filter & frame
  originalPhotos: (string | null)[]; // 3 raw photo captures
  filter: FilterId;
  gifSettings: GifSettings;
  finalPhotoStrip: string | null;
  finalGif: string | null;
  isProcessing: boolean;
}

export interface AdminStats {
  totalFrames: number;
  activeFrames: number;
  totalSessions: number;
  totalPhotos: number;
  totalGifs: number;
}

export interface PhotoboothSessionRecord {
  id: string;
  createdAt: string;
  frameId: string;
  frameName: string;
  photos: (string | null)[];
  photoStripUrl: string | null;
  videoUrl?: string | null;
  filter: FilterId;
  customBgColor?: string;
}
