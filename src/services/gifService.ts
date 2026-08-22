import type { GifSettings } from '../types';
import { SimpleGifEncoder } from '../utils/gifEncoder';

function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Generate 15-second HD Animated Video (MP4 / WebM) from array of 3 photo Data URLs
 */
export async function generatePhotoVideo(
  photoUrls: string[],
  settings: GifSettings,
  targetDurationSec: number = 15
): Promise<{ url: string; mimeType: string; isVideo: boolean }> {
  const validPhotos = photoUrls.filter((url): url is string => Boolean(url));
  if (validPhotos.length === 0) {
    return { url: '', mimeType: 'video/mp4', isVideo: true };
  }

  // 1. High Definition video canvas size: 640 x 480 px
  const targetW = 640;
  const targetH = 480;

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { url: validPhotos[0], mimeType: 'image/png', isVideo: false };
  }

  // Load images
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

  const speedMap: Record<GifSettings['speed'], number> = {
    slow: 1000,
    normal: 500,
    fast: 250,
  };
  const frameDelayMs = speedMap[settings.speed] || 500;

  // Smooth loop sequence: 1 -> 2 -> 3 -> 2
  const sequence = [...loadedImages];
  if (sequence.length === 3) {
    sequence.push(loadedImages[1]);
  }

  // Check MediaRecorder browser video support (MP4 or WebM)
  if (typeof window !== 'undefined' && typeof (window as any).MediaRecorder !== 'undefined' && canvas.captureStream) {
    try {
      const stream = canvas.captureStream(30);

      let mimeType = 'video/mp4';
      if (MediaRecorder.isTypeSupported('video/mp4;codecs=h264')) {
        mimeType = 'video/mp4;codecs=h264';
      } else if (MediaRecorder.isTypeSupported('video/mp4')) {
        mimeType = 'video/mp4';
      } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) {
        mimeType = 'video/webm;codecs=vp9';
      } else if (MediaRecorder.isTypeSupported('video/webm')) {
        mimeType = 'video/webm';
      }

      const recorderOptions: MediaRecorderOptions = { mimeType };
      const mediaRecorder = new MediaRecorder(stream, recorderOptions);
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      const recordPromise = new Promise<{ url: string; mimeType: string; isVideo: boolean }>((resolve) => {
        mediaRecorder.onstop = async () => {
          const videoBlob = new Blob(chunks, { type: mimeType });
          const dataUrl = await blobToDataURL(videoBlob);
          resolve({ url: dataUrl, mimeType, isVideo: true });
        };
      });

      mediaRecorder.start(100);

      const startTime = Date.now();
      const totalDurationMs = targetDurationSec * 1000;

      return new Promise((resolve) => {
        let currentFrameIdx = 0;
        let lastSwitchTime = Date.now();

        const drawCurrentFrame = () => {
          const img = sequence[currentFrameIdx % sequence.length];

          ctx.clearRect(0, 0, targetW, targetH);
          ctx.fillStyle = '#FFF9F5';
          ctx.fillRect(0, 0, targetW, targetH);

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

          // Watermark stamp in corner
          ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = 'rgba(84, 43, 56, 0.85)';
          ctx.fillText('MI BOOTH 🎀 • 15s MEMORY', 16, targetH - 16);
        };

        drawCurrentFrame();

        const animInterval = setInterval(() => {
          const now = Date.now();
          const elapsed = now - startTime;

          if (elapsed >= totalDurationMs) {
            clearInterval(animInterval);
            if (mediaRecorder.state !== 'inactive') {
              mediaRecorder.stop();
            }
            recordPromise.then(resolve);
            return;
          }

          if (now - lastSwitchTime >= frameDelayMs) {
            currentFrameIdx++;
            lastSwitchTime = now;
            drawCurrentFrame();
          }
        }, 30);
      });
    } catch (e) {
      console.warn('MediaRecorder video encoding failed, falling back to GIF...', e);
    }
  }

  // Fallback to GIF encoder if MediaRecorder not supported
  const gifEncoder = new SimpleGifEncoder(320, 240);
  for (let i = 0; i < sequence.length; i++) {
    const img = sequence[i];
    ctx.clearRect(0, 0, 320, 240);
    ctx.fillStyle = '#FFF9F5';
    ctx.fillRect(0, 0, 320, 240);
    ctx.drawImage(img, 0, 0, 320, 240);
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(84, 43, 56, 0.8)';
    ctx.fillText('MI BOOTH 🎀', 12, 228);
    const imageData = ctx.getImageData(0, 0, 320, 240);
    gifEncoder.addFrame(imageData, frameDelayMs);
  }
  const gifBlob = gifEncoder.render();
  const dataUrl = await blobToDataURL(gifBlob);
  return { url: dataUrl, mimeType: 'image/gif', isVideo: false };
}

// Backward compatibility alias for generatePhotoGif
export async function generatePhotoGif(
  photoUrls: string[],
  settings: GifSettings
): Promise<string> {
  const result = await generatePhotoVideo(photoUrls, settings, 15);
  return result.url;
}
