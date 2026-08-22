import type { PhotoboothSessionRecord } from '../types';

const STORAGE_KEY = 'mi_booth_session_history';

/**
 * Helper to generate cute mock sample photo Data URLs for initial seed
 */
function createSamplePhotoSvg(label: string, emoji: string, bg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="${bg}" />
      <circle cx="200" cy="120" r="50" fill="#FFFFFF" opacity="0.6" />
      <text x="200" y="135" font-family="serif" font-size="38" text-anchor="middle">${emoji}</text>
      <text x="200" y="210" font-family="serif" font-size="20" font-weight="bold" fill="#542B38" text-anchor="middle">${label}</text>
      <text x="200" y="240" font-family="sans-serif" font-size="12" fill="#B96F83" text-anchor="middle">MI BOOTH STUDIO 🎀</text>
    </svg>
  `)}`;
}

/**
 * Seed initial sample sessions if localStorage history is empty
 */
function getInitialSeedSessions(): PhotoboothSessionRecord[] {
  const now = Date.now();
  return [
    {
      id: 'session-seed-1',
      createdAt: new Date(now - 1000 * 60 * 15).toISOString(),
      frameId: 'flower-garden',
      frameName: 'Flower Garden 🌸',
      photos: [
        createSamplePhotoSvg('Pose #1 Daisy', '🌸', '#FFF5F8'),
        createSamplePhotoSvg('Pose #2 Smile', '🎀', '#FBE8EF'),
        createSamplePhotoSvg('Pose #3 Peace', '💖', '#FFF9F5'),
      ],
      photoStripUrl: null,
      filter: 'blush',
      customBgColor: '#FFF5F8',
    },
    {
      id: 'session-seed-2',
      createdAt: new Date(now - 1000 * 60 * 120).toISOString(),
      frameId: 'bunny-party',
      frameName: 'Bunny Party 🐰',
      photos: [
        createSamplePhotoSvg('Bunny Pose 1', '🐰', '#FFFDF7'),
        createSamplePhotoSvg('Bunny Pose 2', '🥕', '#FFF9F5'),
        createSamplePhotoSvg('Bunny Pose 3', '✨', '#FDF3F7'),
      ],
      photoStripUrl: null,
      filter: 'soft',
      customBgColor: '#FFFDF7',
    },
    {
      id: 'session-seed-3',
      createdAt: new Date(now - 1000 * 60 * 360).toISOString(),
      frameId: 'starry-night',
      frameName: 'Starry Night ⭐',
      photos: [
        createSamplePhotoSvg('Starry Pose 1', '⭐', '#F0F4FF'),
        createSamplePhotoSvg('Starry Pose 2', '🌙', '#FFF9F5'),
        createSamplePhotoSvg('Starry Pose 3', '✨', '#FBE8EF'),
      ],
      photoStripUrl: null,
      filter: 'dreamy',
      customBgColor: '#F0F4FF',
    },
  ];
}

export function getSavedSessions(): PhotoboothSessionRecord[] {
  try {
    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) {
      const initial = getInitialSeedSessions();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(json);
  } catch (e) {
    console.warn('Failed to load session history:', e);
    return [];
  }
}

export function saveSessionRecord(record: PhotoboothSessionRecord): void {
  try {
    const existing = getSavedSessions();
    // Avoid duplicate session saves
    const filtered = existing.filter((s) => s.id !== record.id);
    const updated = [record, ...filtered];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save session record:', e);
  }
}

export function deleteSessionRecord(id: string): PhotoboothSessionRecord[] {
  try {
    const existing = getSavedSessions();
    const updated = existing.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.warn('Failed to delete session record:', e);
    return [];
  }
}

export function clearAllSessionRecords(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear session history:', e);
  }
}
