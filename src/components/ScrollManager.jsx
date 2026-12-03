import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SterlingGateNavigation } from './ui/sterling-gate-kinetic-navigation';

// Import new modular section components
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function ScrollManager({ canvasRef, lenisRef, isReady, onOpenProject }) {
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const lastProgressRef = useRef({});
  const [activeSection, setActiveSection] = useState('section-1');
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    if (!isReady) return;

    const ctx = gsap.context(() => {
      const videos = ['video1', 'video2', 'video3', 'video4'];
      
      videos.forEach((videoName, idx) => {
        const sectionId = `#section-${idx + 1}`;

        lastProgressRef.current[videoName] = 0;

        let startTrigger = 'top top';
        let endTrigger = 'bottom top';
        
        if (idx === 3) {
          // Section 4 ends differently
          endTrigger = 'bottom bottom';
        }

        ScrollTrigger.create({
          trigger: sectionId,
          start: startTrigger,
          end: endTrigger,
          scrub: true,
          onUpdate: (self) => {
            const currentProgress = self.progress;
            const lastProgress = lastProgressRef.current[videoName];
            const direction = currentProgress >= lastProgress ? 1 : -1;
            lastProgressRef.current[videoName] = currentProgress;

            if (canvasRef.current) {
              // Direct hardware-accelerated video scrub
              canvasRef.current.updateProgress(videoName, currentProgress);
            }
          },
          onEnter: () => {
             if (canvasRef.current) canvasRef.current.setActive(videoName);
          },
          onEnterBack: () => {
             if (canvasRef.current) canvasRef.current.setActive(videoName);
          }
        });
      });

      // Global Scroll Progress
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => setScrollPercent(Math.round(self.progress * 100))
      });

      // Active Navigation tracking
      const sectionIds = ['section-1', 'section-2', 'section-3', 'section-4-exp', 'section-4-proj', 'section-4-edu', 'section-4-contact'];
      sectionIds.forEach((id) => {
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      // =========================================================
      // GSAP CHOREOGRAPHY - TOGGLE ACTIONS & SCRUBS
      // =========================================================

      // SECTION 1: HOME
      const homeTl = gsap.timeline({
        scrollTrigger: { trigger: '#section-1', start: 'top 80%', toggleActions: "play none none reverse" }
      });
      
      homeTl.to('.h-line', { scaleX: 1, duration: 1.5, ease: "expo.out" })
            .to('.h-label', { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=1")
            .to('.h-title .line-inner', { y: "0%", rotation: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.06, ease: "power4.out" }, "-=0.8")
            .to('.h-desc', { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.8")
            .to('.h-coord', { opacity: 1, duration: 1 }, "-=1")
            .to('.h-image', { opacity: 1, y: 0, duration: 1.5, ease: "expo.out" }, "-=1")
            .to('.h-scroll', { opacity: 1, y: 0, duration: 1 }, "-=0.5");

      gsap.to('.home-content', {
        y: -150, opacity: 0, filter: "blur(10px)",
        scrollTrigger: { trigger: '#section-1', start: '30% top', end: '90% top', scrub: true }
      });

      // SECTION 2: ABOUT
      const aboutTl = gsap.timeline({
        scrollTrigger: { trigger: '#section-2-content', start: 'top 75%', toggleActions: "play none none reverse" }
      });
      
      aboutTl.to('.a-line', { scaleY: 1, duration: 1.5, ease: "expo.out" })
             .to('.a-label', { opacity: 1, x: 0, duration: 0.8 }, "-=1")
             .to('.a-head .line-inner', { y: "0%", rotation: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.06, ease: "power4.out" }, "-=1.2")
             .to('.a-para .line-inner', { y: "0%", rotation: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.02, ease: "power4.out" }, "-=0.8")
             .to('.a-cap-line', { scaleX: 1, duration: 0.8, stagger: 0.1, ease: "expo.out" }, "-=0.5")
             .to('.a-cap-text', { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" }, "<0.1");

      gsap.to('#section-2-content', {
        y: -100, opacity: 0, filter: "blur(8px)",
        scrollTrigger: { trigger: '#section-2', start: '75% top', end: '100% top', scrub: true }
      });

      // SECTION 3: SKILLS
      const skillsTl = gsap.timeline({
        scrollTrigger: { trigger: '#section-3-content', start: 'top 75%', toggleActions: "play none none reverse" }
      });
      
      skillsTl.to('.s-line', { scaleY: 1, scaleX: 1, duration: 1.5, ease: "expo.out" })
              .to('.s-num', { opacity: 1, duration: 0.5, stagger: 0.1 }, "-=1")
              .to('.s-head', { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" }, "-=0.8")
              .to('.s-list', { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" }, "-=0.6");

      gsap.to('#section-3-content', {
        y: -100, opacity: 0, filter: "blur(8px)",
        scrollTrigger: { trigger: '#section-3', start: '75% top', end: '100% top', scrub: true }
      });

      // SECTION 4: SEQUENTIAL CHAPTERS (Experience -> Projects -> Education -> Contact)
      const tl4 = gsap.timeline({
        scrollTrigger: { trigger: '#section-4', start: 'top top', end: 'bottom bottom', scrub: true }
      });

      // 0-25%: EXPERIENCE
      tl4.to('.exp-container', { opacity: 1, filter: "blur(0px)", y: 0, pointerEvents: "auto", duration: 0.5, ease: 'power2.out' })
         .to('.exp-main-line', { scaleY: 1, duration: 1.5, ease: 'none' })
         .to('.exp-node', { opacity: 1, duration: 0.1, stagger: 0.5 }, "-=1.5")
         .to('.exp-content', { opacity: 1, y: 0, duration: 0.5, stagger: 0.5, ease: "power2.out" }, "-=1.5")
         .to('.exp-container', { opacity: 1, duration: 1.5 }) // HOLD
         .to('.exp-container', { opacity: 0, y: -40, filter: "blur(5px)", pointerEvents: "none", duration: 0.5, ease: 'power2.in' }); 

      // 25-55%: PROJECTS (Simplified for new grid layout)
      tl4.to('.proj-container', { opacity: 1, pointerEvents: "auto", duration: 0.5, ease: "power2.out" })
         .to('.proj-grid', { y: -300, duration: 5, ease: "none" }) // Fake scroll
         .to('.proj-container', { opacity: 0, y: -40, filter: "blur(5px)", pointerEvents: "none", duration: 0.5, ease: 'power2.in' }); 

      // 55-75%: EDUCATION
      tl4.to('.edu-container', { opacity: 1, y: 0, filter: "blur(0px)", pointerEvents: "auto", duration: 0.5, ease: 'power2.out' })
         .to('.edu-line', { scaleY: 1, duration: 0.5, ease: "expo.out" })
         .to('.edu-container', { opacity: 1, duration: 1.5 }) // HOLD
         .to('.edu-container', { opacity: 0, scale: 0.95, filter: "blur(5px)", pointerEvents: "none", duration: 0.5, ease: 'power2.in' }); 

      // 75-100%: CONTACT
      tl4.to('.contact-container', { opacity: 1, y: 0, filter: "blur(0px)", pointerEvents: "auto", duration: 0.5, ease: 'power2.out' })
         .to('.c-title .line-inner', { y: "0%", rotation: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.06, ease: "power4.out" })
         .to('.c-btn', { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)" }, "-=0.5")
         .to('.contact-container', { opacity: 1, duration: 3 }); // HOLD

      // =========================================================
      // MAGNETIC HOVER EFFECT (Awwwards Style)
      // =========================================================
      const magnetics = document.querySelectorAll('[data-magnetic]');
      magnetics.forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

        el.addEventListener("mousemove", (e) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - rect.left - rect.width / 2;
          const relY = e.clientY - rect.top - rect.height / 2;
          xTo(relX * 0.15); // 0.15 pull strength
          yTo(relY * 0.15);
        });

        el.addEventListener("mouseleave", () => {
          xTo(0);
          yTo(0);
        });
      });

      // =========================================================
      // 3D CARD TILT EFFECT
      // =========================================================
      const tiltCards = document.querySelectorAll('.tilt-card');
      tiltCards.forEach((card) => {
        gsap.set(card, { transformPerspective: 1000 });
        
        const rX = gsap.quickTo(card, "rotateX", { duration: 0.5, ease: "power3.out" });
        const rY = gsap.quickTo(card, "rotateY", { duration: 0.5, ease: "power3.out" });

        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          
          // Clamp between -8deg and +8deg
          const rotateX = (0.5 - y) * 16;
          const rotateY = (x - 0.5) * 16;
          
          rX(rotateX);
          rY(rotateY);
        });

        card.addEventListener("mouseleave", () => {
          rX(0);
          rY(0);
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, [canvasRef, isReady]);

  const scrollToSection = (id) => {
    const getDocTop = (selector) => {
      const el = document.querySelector(selector);
      return el ? el.getBoundingClientRect().top + window.scrollY : null;
    };

    const scrollToY = (targetY) => {
      if (targetY === null || Number.isNaN(targetY)) return;
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, { duration: 1.4 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    };

    const section4El = document.querySelector('#section-4');
    if (section4El && id.startsWith('section-4')) {
      const section4Top = section4El.getBoundingClientRect().top + window.scrollY;
      const section4Scrollable = Math.max(section4El.offsetHeight - window.innerHeight, 0);
      // Match tl4 total duration (~17.92s) so each chapter lands cleanly in its active hold window
      const progressMap = {
        'section-4-exp': 2.0 / 17.92,
        'section-4-proj': 5.2 / 17.92,
        'section-4-edu': 11.7 / 17.92,
        'section-4-contact': 16.2 / 17.92,
      };
      const progress = progressMap[id] ?? 2.0 / 17.92;
      scrollToY(section4Top + section4Scrollable * progress);
      return;
    }

    const top = getDocTop(`#${id}`);
    if (top !== null) {
      // Slight +20px offset ensures sticky trigger animations engage reliably
      scrollToY(id === 'section-1' ? top : top + 20);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full z-10 text-offwhite">
      
      <SterlingGateNavigation scrollToSection={scrollToSection} activeSection={activeSection} />

      <Hero />
      <About />
      <Skills />

      {/* SECTION 4: SEQUENTIAL CHAPTERS */}
      <div id="section-4" className="w-full h-[1800vh] relative">
        <div id="section-4-proj-anchor" className="absolute top-[25%] w-full h-1"></div>
        <div id="section-4-edu-anchor" className="absolute top-[60%] w-full h-1"></div>
        <div id="section-4-contact-anchor" className="absolute top-[80%] w-full h-1"></div>

        <div className="sticky top-0 w-full h-screen flex items-center justify-center px-8 md:px-[10%] cinematic-vignette pointer-events-none">
          <Experience />
          <Projects onOpenProject={onOpenProject} />
          <Education />
          <Contact />
        </div>
      </div>

    </div>
  );
}
