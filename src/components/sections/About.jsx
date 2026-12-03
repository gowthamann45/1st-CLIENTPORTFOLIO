import React from 'react';

export function About() {
  return (
    <div id="section-2" className="w-full h-[400vh] relative">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center">
        <div className="w-full h-full flex items-center px-5 md:px-[10%] cinematic-vignette pointer-events-none">
        
        <div id="section-2-content" className="w-full flex flex-col md:flex-row justify-between items-center md:items-start pointer-events-auto max-w-[1400px] mx-auto gap-8 md:gap-16 pt-16 md:pt-0">
          
          {/* LEFT: Section Title (Asymmetric Push) */}
          <div className="flex-shrink-0 flex flex-col gap-4 md:gap-6 md:w-[30%] md:pt-24 hidden md:flex">
            <div className="a-label opacity-0 -translate-x-4 flex flex-col items-start gap-2 relative z-20">
              <span className="font-display text-4xl md:text-5xl font-black text-accent leading-none">02</span>
              <span className="font-display text-xl md:text-3xl font-bold text-white/50 tracking-[0.2em] uppercase leading-none mt-1">
                ABOUT
              </span>
            </div>
            <div className="a-line w-[2px] h-24 md:h-[200px] scale-y-0 bg-accent/30 origin-top mt-2"></div>
          </div>

          {/* RIGHT: Editorial Split with Glassmorphism */}
          <div className="w-full md:w-[65%] bg-charcoal-900/40 backdrop-blur-md p-5 md:p-10 lg:p-12 rounded-2xl border border-white/5 shadow-2xl">
            <h2 className="a-head font-display font-bold text-white mb-4 md:mb-8 text-2xl sm:text-4xl md:text-5xl leading-tight">
              <span className="line-wrapper block"><span className="line-inner block text-white">BUILDING</span></span>
              <span className="line-wrapper block"><span className="line-inner block text-accent">WITH PURPOSE.</span></span>
              <span className="line-wrapper block mt-2 md:mt-4"><span className="line-inner block text-white">ENGINEERING</span></span>
              <span className="line-wrapper block"><span className="line-inner block text-accent">WITH PRECISION.</span></span>
            </h2>
            
            <div className="a-para mb-5 md:mb-10 text-body-editorial text-white/80 leading-relaxed text-sm md:text-base max-w-2xl">
              <div className="line-wrapper block"><span className="line-inner block">To secure an entry-level Civil Engineer position where I can apply</span></div>
              <div className="line-wrapper block"><span className="line-inner block">my knowledge of <span className="text-white font-medium">structural design</span>, <span className="text-white font-medium">site supervision</span>, and</span></div>
              <div className="line-wrapper block"><span className="line-inner block"><span className="text-white font-medium">construction planning</span>. Eager to utilize my skills in <span className="text-accent font-medium">AutoCAD</span>,</span></div>
              <div className="line-wrapper block"><span className="line-inner block"><span className="text-accent font-medium">Revit</span>, and <span className="text-accent font-medium">STAAD Pro</span> while contributing to quality projects.</span></div>
              <div className="line-wrapper block mt-4"><span className="line-inner block">Committed to continuous learning and developing into a skilled</span></div>
              <div className="line-wrapper block"><span className="line-inner block">structural and site engineering professional.</span></div>
            </div>

            {/* Information Blocks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="flex flex-col gap-4 col-span-2">
                <span className="text-technical text-white/40 mb-1 tracking-[0.3em] border-b border-white/10 pb-2">CORE CAPABILITIES</span>
                {['DESIGNER'].map((label, i) => (
                  <div key={i} className="flex items-center gap-4 group interactive-hover" data-cursor="VIEW">
                    <span className="text-technical text-white/30 group-hover:text-accent transition-colors duration-300">0{i+1}</span>
                    <div className="a-cap-line h-[1px] w-8 md:w-12 bg-white/20 group-hover:bg-accent group-hover:w-16 md:group-hover:w-24 transition-all duration-500 scale-x-0 origin-left"></div>
                    <span className="a-cap-text text-section-title text-[11px] md:text-sm opacity-0 -translate-x-4 group-hover:text-white transition-colors duration-300 tracking-widest">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
      </div>
    </div>
  );
}
