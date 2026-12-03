import { useRef, forwardRef, useImperativeHandle, useState, useEffect, useCallback } from 'react';

export const CanvasRenderer = forwardRef((props, ref) => {
  const [activeVideo, setActiveVideo] = useState('video1');

  const videoRefs = useRef({
    video1: null,
    video2: null,
    video3: null,
    video4: null
  });

  const pendingProgressRef = useRef({
    video1: 0,
    video2: 0,
    video3: 0,
    video4: 0
  });
  const unlockedRef = useRef(false);

  const applyVideoTime = useCallback((videoName, progress) => {
    const video = videoRefs.current[videoName];
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0 || video.readyState < 1) {
      return;
    }
    const clamped = Math.min(Math.max(progress, 0), 1);
    // Keep a tiny non-zero offset at 0 so mobile decoders paint frame 0 instead of black
    const targetTime = clamped === 0 ? Math.min(0.001, video.duration) : clamped * video.duration;
    if (Math.abs(video.currentTime - targetTime) > 0.0005) {
      video.currentTime = targetTime;
    }
  }, []);

  useEffect(() => {
    // Ensure mobile browsers start loading metadata/first frame
    Object.entries(videoRefs.current).forEach(([vName, video]) => {
      if (video && video.readyState === 0) {
        video.load();
      } else if (video && video.readyState >= 1) {
        applyVideoTime(vName, pendingProgressRef.current[vName]);
      }
    });

    // Mobile Chrome/Brave require a user gesture to unlock video frame decoding
    const unlockMobileVideos = () => {
      if (unlockedRef.current) return;
      unlockedRef.current = true;

      Object.entries(videoRefs.current).forEach(([vName, video]) => {
        if (!video) return;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              video.pause();
              applyVideoTime(vName, pendingProgressRef.current[vName]);
            })
            .catch(() => {
              // Ignore if blocked; metadata/seek fallback still applies when ready
            });
        }
      });
    };

    window.addEventListener('touchstart', unlockMobileVideos, { passive: true, once: true });
    window.addEventListener('pointerdown', unlockMobileVideos, { passive: true, once: true });

    return () => {
      window.removeEventListener('touchstart', unlockMobileVideos);
      window.removeEventListener('pointerdown', unlockMobileVideos);
    };
  }, [applyVideoTime]);

  useImperativeHandle(ref, () => ({
    updateProgress: (videoName, progress) => {
      pendingProgressRef.current[videoName] = progress;
      applyVideoTime(videoName, progress);
    },
    setActive: (videoName) => {
      setActiveVideo(videoName);
    }
  }));

  return (
    <div className="fixed top-0 left-0 w-screen h-screen z-0 pointer-events-none">
      {['video1', 'video2', 'video3', 'video4'].map((vName) => (
        <video
          key={vName}
          ref={(el) => {
            videoRefs.current[vName] = el;
          }}
          src={`/optimized-frames/${vName}.mp4`}
          className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
          style={{ opacity: activeVideo === vName ? 0.8 : 0 }}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedMetadata={() => applyVideoTime(vName, pendingProgressRef.current[vName])}
          onLoadedData={() => applyVideoTime(vName, pendingProgressRef.current[vName])}
        />
      ))}
    </div>
  );
});
