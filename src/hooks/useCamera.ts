import { useState, useEffect, useRef, useCallback } from 'react';

export interface CameraState {
  isStreaming: boolean;
  permissionGranted: boolean | null;
  error: string | null;
  isDemoMode: boolean;
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [state, setState] = useState<CameraState>({
    isStreaming: false,
    permissionGranted: null,
    error: null,
    isDemoMode: false,
  });

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setState((prev) => ({ ...prev, isStreaming: false }));
  }, []);

  const startCamera = useCallback(async () => {
    stopCamera();

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API not supported on this browser.');
      }

      let stream: MediaStream | null = null;

      // 1st attempt: try user facingMode
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });
      } catch (e) {
        console.warn('FacingMode constraint failed, trying generic video constraint...', e);
      }

      // 2nd attempt: generic video for desktop webcams
      if (!stream) {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      streamRef.current = stream;

      // Attach stream to video ref if already rendered
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        try {
          await videoRef.current.play();
        } catch (playErr) {
          console.warn('Video play error:', playErr);
        }
      }

      setState({
        isStreaming: true,
        permissionGranted: true,
        error: null,
        isDemoMode: false,
      });
    } catch (err: any) {
      console.warn('Webcam start failed completely:', err);
      const isDenied = err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError';
      setState({
        isStreaming: false,
        permissionGranted: isDenied ? false : null,
        error: isDenied
          ? 'Camera access was denied. Please allow camera permissions in your browser bar.'
          : 'Camera isn\'t available or is being used by another app.',
        isDemoMode: false,
      });
    }
  }, [stopCamera]);

  // Ensure stream is attached whenever videoRef becomes available or isStreaming changes
  useEffect(() => {
    if (state.isStreaming && !state.isDemoMode && streamRef.current && videoRef.current) {
      if (videoRef.current.srcObject !== streamRef.current) {
        videoRef.current.srcObject = streamRef.current;
        videoRef.current.play().catch((e) => console.warn('Play error on mount:', e));
      }
    }
  }, [state.isStreaming, state.isDemoMode]);

  const enableDemoMode = useCallback(() => {
    stopCamera();
    setState({
      isStreaming: true,
      permissionGranted: true,
      error: null,
      isDemoMode: true,
    });
  }, [stopCamera]);

  // Capture current video frame to PNG Data URL (with optional horizontal mirror flipping)
  const captureFrame = useCallback((isMirrored: boolean = true): string | null => {
    if (state.isDemoMode) {
      // Create cute animated selfie simulation for demo fallback
      const demoCanvas = document.createElement('canvas');
      demoCanvas.width = 640;
      demoCanvas.height = 480;
      const ctx = demoCanvas.getContext('2d');
      if (!ctx) return null;

      const gradients = [
        ['#FBE8EF', '#F4C7D7'],
        ['#FFF9F5', '#D99AAA'],
        ['#FDF3F7', '#B96F83'],
      ];
      const selectedG = gradients[Math.floor(Math.random() * gradients.length)];
      const grad = ctx.createLinearGradient(0, 0, 640, 480);
      grad.addColorStop(0, selectedG[0]);
      grad.addColorStop(1, selectedG[1]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 640, 480);

      ctx.fillStyle = '#542B38';
      ctx.font = '28px "Cormorant Garamond", serif';
      ctx.textAlign = 'center';
      ctx.fillText('MI BOOTH 🎀 DEMO POSE', 320, 200);

      const icons = ['✨ 🎀 ♡ ✨', '🌸 📸 🌸', '🎀 💖 🎀'];
      ctx.font = '42px sans-serif';
      ctx.fillText(icons[Math.floor(Math.random() * icons.length)], 320, 260);

      ctx.font = '16px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#B96F83';
      ctx.fillText(`SNAP MOMENT • ${new Date().toLocaleTimeString()}`, 320, 320);

      return demoCanvas.toDataURL('image/png');
    }

    if (!videoRef.current || !state.isStreaming) return null;

    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (isMirrored) {
      // Flip horizontally to mirror selfie camera capture
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    } else {
      // Standard non-mirrored video capture
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    }

    return canvas.toDataURL('image/png');
  }, [state.isDemoMode, state.isStreaming]);

  // Clean up camera stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return {
    videoRef,
    canvasRef,
    state,
    startCamera,
    stopCamera,
    captureFrame,
    enableDemoMode,
  };
}
