import React from 'react';

export function Hero() {
  return (
    <div id="section-1" className="w-full h-[400vh] relative">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center">
        <div className="w-full h-full flex flex-col justify-center px-5 md:px-[5%] cinematic-overlay pointer-events-none">

          {/* LEFT / PRIMARY AREA (Asymmetric Layout) */}
          <div className="home-content w-full md:w-[50%] pointer-events-auto flex flex-col justify-center bg-charcoal-900/40 backdrop-blur-md border-r border-b border-white/5 p-6 md:p-8 rounded-2xl md:ml-12 mt-16 md:mt-0">

            <div className="h-label opacity-0 translate-y-4 mb-4">
              <span className="text-micro block mb-1">CIVIL ENGINEERING</span>
            </div>

            <h1 className="h-title text-4xl sm:text-6xl md:text-7xl lg:text-[100px] font-display font-bold text-white mb-5 md:mb-6 -ml-1 leading-[0.9]">
              <span className="line-wrapper block"><span className="line-inner block text-white">IYYANATHAN</span></span>
            </h1>

            <div className="h-line h-[2px] bg-accent mb-6 scale-x-0 w-full max-w-sm origin-left"></div>

            <div className="h-desc opacity-0 translate-y-4">
              <p className="text-section-title mb-4 tracking-widest text-white/80 leading-relaxed text-xs md:text-sm">
                STRUCTURAL DESIGN <span className="text-accent/50 mx-1">/</span> CONSTRUCTION <span className="text-accent/50 mx-1">/</span> SITE ENGINEERING
              </p>
              <p className="text-body-editorial max-w-md text-white/80 text-sm md:text-base">
                "Engineering structures with precision, purpose, and practical understanding."
              </p>
            </div>

            <div className="mt-8 opacity-0 h-scroll translate-y-4">
              <button className="c-btn flex items-center gap-4 text-technical text-white hover:text-accent transition-colors magnetic" data-magnetic>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm">
                  <span className="animate-bounce">↓</span>
                </div>
                SCROLL TO EXPLORE
              </button>
            </div>
          </div>

          {/* RIGHT / SECONDARY AREA */}
          <div className="h-coord opacity-0 absolute top-24 md:top-32 right-8 md:right-[10%] text-right pointer-events-auto hidden md:block">
            <span className="text-technical block text-white/60">DINDIGUL / INDIA</span>
            <span className="text-technical block text-accent">10° 21' N</span>
            <span className="text-technical block text-accent">77° 57' E</span>
          </div>

          {/* Visual Anchor */}
          <div className="h-image absolute z-20 top-[15%] md:top-[20%] right-[5%] md:right-[10%] w-[55vw] md:w-[35vw] max-w-[450px] aspect-[3/4] opacity-0 translate-y-24 hidden md:flex flex-col items-center justify-center pointer-events-auto interactive-hover group">

            {/* Highlight Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-white/10 blur-[50px] rounded-full opacity-50 group-hover:opacity-100 group-hover:bg-white/20 group-hover:blur-[70px] transition-all duration-700 pointer-events-none -z-10"></div>

            <img src="/ProfilePic/6x4_nobg.png" alt="Iyyanathan" className="w-full h-full object-contain opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-700 pointer-events-none drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] group-hover:drop-shadow-[0_0_25px_rgba(255,255,255,0.25)]" />
          </div>

        </div>
      </div>
    </div>
  );
}
