import type { Frame, FilterId } from '../types';
import { PHOTO_FILTERS } from '../data/filters';

/**
 * Composite export engine that renders the 3 captured photos into a physical photo strip PNG
 */
export async function renderFinalPhotoStrip(
  photos: (string | null)[],
  frame: Frame | null,
  filterId: FilterId,
  bgColor?: string,
  bgImage?: string | null
): Promise<string> {
  const validPhotos = photos.filter((p): p is string => Boolean(p));
  if (validPhotos.length === 0) {
    throw new Error('No photos captured to render strip');
  }

  // Dimensions for realistic print photo strip: 600 x 1400 px
  const width = 600;
  const height = 1400;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to create canvas context');
  }

  // 1. Draw base background (Color or Custom Pattern Image)
  const paperBg = bgColor || frame?.bgColor || '#FFF9F5';
  ctx.fillStyle = paperBg;
  ctx.fillRect(0, 0, width, height);

  if (bgImage) {
    try {
      const bgImg = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = (e) => reject(e);
        img.src = bgImage;
      });
      // Draw background pattern or image scaled to fill frame
      ctx.drawImage(bgImg, 0, 0, width, height);
    } catch (e) {
      console.warn('Failed to load background image, using fallback color', e);
    }
  }

  // 2. Add subtle physical paper grain/noise texture
  ctx.fillStyle = 'rgba(84, 43, 56, 0.02)';
  for (let i = 0; i < 4000; i++) {
    const rx = Math.random() * width;
    const ry = Math.random() * height;
    ctx.fillRect(rx, ry, 1.5, 1.5);
  }

  // Photo slot specifications matching frame layout
  const photoW = width - 80;
  const photoH = 340;
  const photoX = 40;
  const photoYs = [80, 450, 820];

  const currentFilter = PHOTO_FILTERS.find((f) => f.id === filterId) || PHOTO_FILTERS[0];

  // 3. Render 3 Photos into slots
  const loadedPhotos: HTMLImageElement[] = await Promise.all(
    validPhotos.map(
      (src) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = (e) => reject(e);
          img.src = src;
        })
    )
  );

  for (let i = 0; i < 3; i++) {
    const photoImg = loadedPhotos[i] || loadedPhotos[0];
    const py = photoYs[i];

    ctx.save();
    // Clip photo to rounded rectangle slot
    ctx.beginPath();
    ctx.roundRect(photoX, py, photoW, photoH, 8);
    ctx.clip();

    // Apply CSS filter parameters to Canvas context
    if (currentFilter.cssFilter && currentFilter.cssFilter !== 'none') {
      ctx.filter = currentFilter.cssFilter;
    }

    // Draw photo centered & scaled to fill slot
    const imgRatio = photoImg.width / photoImg.height;
    const slotRatio = photoW / photoH;
    let drawW = photoW;
    let drawH = photoH;
    let drawX = photoX;
    let drawY = py;

    if (imgRatio > slotRatio) {
      drawW = photoH * imgRatio;
      drawX = photoX + (photoW - drawW) / 2;
    } else {
      drawH = photoW / imgRatio;
      drawY = py + (photoH - drawH) / 2;
    }

    ctx.drawImage(photoImg, drawX, drawY, drawW, drawH);

    // Filter color tint overlay if defined (e.g. blush pink tint)
    if (currentFilter.tintColor) {
      ctx.filter = 'none';
      ctx.fillStyle = currentFilter.tintColor;
      ctx.fillRect(photoX, py, photoW, photoH);
    }

    ctx.restore();
  }

  // 4. Render Transparent Frame Overlay PNG on top of photos
  if (frame && frame.imageUrl) {
    const frameImg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
      img.src = frame.imageUrl;
    });
    ctx.filter = 'none';
    ctx.drawImage(frameImg, 0, 0, width, height);
  }

  // 5. Add printed details & date timestamp at bottom if no frame text
  const todayStr = new Date().toISOString().split('T')[0].replace(/-/g, '.');
  ctx.font = '12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = frame?.textColor || '#542B38';
  ctx.textAlign = 'center';
  ctx.globalAlpha = 0.5;
  ctx.fillText(`PETITE PHOTO • ${todayStr} • MEMORY NO. ${Math.floor(1000 + Math.random() * 9000)}`, width / 2, height - 20);
  ctx.globalAlpha = 1.0;

  return canvas.toDataURL('image/png');
}
