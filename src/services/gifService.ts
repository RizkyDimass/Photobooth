import type { GifSettings } from '../types';
import { SimpleGifEncoder } from '../utils/gifEncoder';

/**
 * Generate animated GIF from array of 3 photo Data URLs
 */
export async function generatePhotoGif(
  photoUrls: string[],
  settings: GifSettings
): Promise<string> {
  const validPhotos = photoUrls.filter((url): url is string => Boolean(url));
  if (validPhotos.length === 0) {
    return '';
  }

  try {
    // Determine frame delay in ms based on speed setting
    const speedMap: Record<GifSettings['speed'], number> = {
      slow: 800,
      normal: 400,
      fast: 200,
    };
    const delayMs = speedMap[settings.speed] || 400;

    // Fast GIF canvas size: 240 x 180 px for instant LZW encoding (<100ms)
    const targetW = 240;
    const targetH = 180;

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return validPhotos[0];
    }

    const encoder = new SimpleGifEncoder(targetW, targetH);

    // Load images safely (do not set crossOrigin for data: URIs to prevent browser CORS rejection)
    const loadedImages: HTMLImageElement[] = await Promise.all(
      validPhotos.map(
        (src) =>
          new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            if (!src.startsWith('data:')) {
              img.crossOrigin = 'anonymous';
            }
            img.onload = () => resolve(img);
            img.onerror = (e) => reject(e);
            img.src = src;
          })
      )
    );

    // Loop sequence: 1 -> 2 -> 3 -> 2 -> 1
    const sequence = [...loadedImages];
    if (sequence.length === 3) {
      sequence.push(loadedImages[1]);
    }

    for (let i = 0; i < sequence.length; i++) {
      const img = sequence[i];

      ctx.clearRect(0, 0, targetW, targetH);
      ctx.fillStyle = '#FFF9F5';
      ctx.fillRect(0, 0, targetW, targetH);

      // Draw photo maintaining aspect ratio
      const imgRatio = img.width / img.height;
      const canvasRatio = targetW / targetH;
      let drawW = targetW;
      let drawH = targetH;
      let drawX = 0;
      let drawY = 0;

      if (imgRatio > canvasRatio) {
        drawW = targetH * imgRatio;
        drawX = (targetW - drawW) / 2;
      } else {
        drawH = targetW / imgRatio;
        drawY = (targetH - drawH) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      // Subtle PETITE PHOTO stamp in corner of GIF
      ctx.font = '10px "Cormorant Garamond", serif';
      ctx.fillStyle = 'rgba(84, 43, 56, 0.7)';
      ctx.fillText('PETITE PHOTO 🎀', 8, targetH - 8);

      const imageData = ctx.getImageData(0, 0, targetW, targetH);
      encoder.addFrame(imageData, delayMs);
    }

    const gifBlob = encoder.render();
    return URL.createObjectURL(gifBlob);
  } catch (err) {
    console.error('GIF generation fallback error:', err);
    return validPhotos[0] || '';
  }
}
