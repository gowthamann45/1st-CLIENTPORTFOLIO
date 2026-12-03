import { useState, useEffect, useRef } from 'react'
import { CanvasRenderer } from './components/CanvasRenderer'
import { ScrollManager } from './components/ScrollManager'
import { ProjectDetailPage } from './components/ProjectDetailPage'

import { MagneticCursor } from './components/ui/magnetic-cursor'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger);

function getProjectFromUrl() {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('project');
}

function App() {
  const [initialStandaloneProject] = useState(getProjectFromUrl);
  const [activeProjectId, setActiveProjectId] = useState(getProjectFromUrl);
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);
  const loaderRef = useRef(null);
  const lineRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveProjectId(getProjectFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (initialStandaloneProject) return;

    window.scrollTo(0, 0);

    // Initialize Buttery Smooth Scroll Engine (Lenis)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

      const fakeProgressInterval = setInterval(() => {
        setProgress(p => {
          if (p >= 95) {
            clearInterval(fakeProgressInterval);
            setProgress(100);
            
            const tl = gsap.timeline({
              onComplete: () => setIsReady(true)
            });
            
            tl.to(lineRef.current, { scaleX: 1, duration: 0.5, ease: "power3.out" })
              .to('.loader-text', { opacity: 0, duration: 0.4, stagger: 0.1, ease: "power2.in" })
              .to(loaderRef.current, { 
                clipPath: "inset(0% 0% 100% 0%)", 
                duration: 1.4, 
                ease: "expo.inOut" 
              });
            return 100;
          }
          return p + Math.floor(Math.random() * 15) + 5;
        });
      }, 40);

      return () => {
        lenis.destroy();
        gsap.ticker.remove((time) => lenis.raf(time * 1000));
      };
  }, [initialStandaloneProject]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeProjectId) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activeProjectId]);

  const handleOpenProject = (projectId) => {
    const url = `?project=${encodeURIComponent(projectId)}`;
    window.history.pushState({}, '', url);
    setActiveProjectId(projectId);
  };

  const handleBackToPortfolio = () => {
    if (initialStandaloneProject) {
      window.location.href = window.location.pathname;
      return;
    }
    window.history.pushState({}, '', window.location.pathname);
    document.title = 'IYYANATHAN | Civil Engineering Portfolio';
    setActiveProjectId(null);
  };

  if (initialStandaloneProject) {
    return (
      <MagneticCursor magneticFactor={0.55} blendMode="exclusion" cursorSize={40} lerpAmount={0.5}>
        <ProjectDetailPage
          projectId={activeProjectId || initialStandaloneProject}
          onNavigateProject={handleOpenProject}
          onBackToPortfolio={handleBackToPortfolio}
        />
      </MagneticCursor>
    );
  }

  return (
    <MagneticCursor magneticFactor={0.55} blendMode="exclusion" cursorSize={40} lerpAmount={0.5}>
      <div className="relative w-full bg-charcoal-900 min-h-screen">
        
        {/* Global Architectural Grid */}
        <div className="fixed inset-0 pointer-events-none z-0 flex w-full h-full px-8 md:px-[10%] opacity-20">
          <div className="w-full h-full grid grid-cols-4 md:grid-cols-12 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-full border-r border-white/10 first:border-l hidden md:block"></div>
            ))}
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={`m-${i}`} className="h-full border-r border-white/10 first:border-l md:hidden"></div>
            ))}
          </div>
        </div>

        {/* Cinematic Loading Screen */}
      <div 
        ref={loaderRef}
        className="fixed inset-0 z-[9000] flex flex-col justify-center items-center bg-charcoal-900 px-8 text-center"
      >
        <div className="loader-text mb-24">
          <h1 className="text-display-huge text-[40px] md:text-[64px] tracking-tight mb-2">IYYANATHAN</h1>
          <p className="text-technical text-white/50">CIVIL ENGINEERING PORTFOLIO</p>
        </div>
        
        <div className="absolute bottom-16 md:bottom-24 w-full px-8 md:px-[10%] flex flex-col items-center">
          <div className="loader-text text-technical text-accent mb-4">
            01 / 04 <br className="md:hidden"/> LOADING EXPERIENCE
          </div>
          
          <div className="loader-text text-display-huge text-[60px] md:text-[100px] mb-8 tabular-nums leading-none">
            {progress < 10 ? `0${progress}` : progress}%
          </div>
          
          <div className="w-full max-w-md h-[1px] bg-white/10 overflow-hidden relative loader-text">
            <div 
              ref={lineRef}
              className="absolute left-0 top-0 bottom-0 bg-accent origin-left"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <CanvasRenderer ref={canvasRef} />
      
      <ScrollManager canvasRef={canvasRef} lenisRef={lenisRef} isReady={isReady} onOpenProject={handleOpenProject} />

      {activeProjectId && (
        <ProjectDetailPage
          isOverlay
          projectId={activeProjectId}
          onNavigateProject={handleOpenProject}
          onBackToPortfolio={handleBackToPortfolio}
        />
      )}
      
      </div>
    </MagneticCursor>
  )
}

export default App
