import { useRef, forwardRef, useImperativeHandle, useState } from 'react';

export const CanvasRenderer = forwardRef((props, ref) => {
  const [activeVideo, setActiveVideo] = useState('video1');
  
  const videoRefs = {
    video1: useRef(null),
    video2: useRef(null),
    video3: useRef(null),
    video4: useRef(null)
  };

  useImperativeHandle(ref, () => ({
    updateProgress: (videoName, progress) => {
      const video = videoRefs[videoName]?.current;
      if (video && video.duration) {
        // Hardware accelerated video scrubbing
        video.currentTime = progress * video.duration;
      }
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
          ref={videoRefs[vName]}
          src={`/optimized-frames/${vName}.mp4`}
          className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
          style={{ opacity: activeVideo === vName ? 0.8 : 0 }}
          muted
          playsInline
          preload="auto"
        />
      ))}
    </div>
  );
});
