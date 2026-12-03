import React from 'react';
import { SkewCardWrapper } from '../ui/SkewCardWrapper';

export function Education() {
  return (
    <div className="edu-container absolute inset-0 w-full h-screen max-h-screen flex flex-col justify-center items-center pointer-events-none opacity-0 translate-y-10 scale-95 blur-[5px] overflow-hidden">
      <div className="max-w-[1200px] w-full flex flex-col md:flex-row justify-center md:justify-between items-center md:items-start text-center md:text-left gap-4 md:gap-16 px-5 md:px-[5%]">
        
        {/* Left Side: Large Degree Text */}
        <div className="flex flex-col items-center md:items-start w-full md:w-1/2 md:pt-12">
          {/* Header */}
          <div className="flex items-end gap-3 md:gap-4 mb-3 md:mb-10 w-full relative z-20">
            <span className="font-display text-4xl md:text-5xl font-black text-accent leading-none">06</span>
            <span className="font-display text-xl md:text-3xl font-bold text-white tracking-[0.2em] uppercase leading-none pb-0.5 md:pb-1">
              <span className="text-white/30 mr-2 md:mr-3">/</span> EDUCATION
            </span>
          </div>
          <h2 className="text-5xl sm:text-8xl md:text-[100px] font-display font-bold leading-[0.85] mb-2 md:mb-6 text-white uppercase drop-shadow-md">
            B.E.
          </h2>
          <h3 className="text-sm sm:text-base md:text-xl text-accent tracking-[0.15em] md:tracking-[0.25em] mb-2 md:mb-6 font-bold uppercase">
            ENGINEERING IN CIVIL · DESIGNER
          </h3>
          <p className="text-sm md:text-base font-sans text-white/85 max-w-md leading-relaxed">
            Focusing on modern structural integrity, architectural design, and sustainable infrastructure engineering.
          </p>
        </div>
        
        {/* Center Line Divider */}
        <div className="hidden md:block edu-line w-[1px] h-[250px] scale-y-0 bg-white/20 origin-top mt-12"></div>

        {/* Right Side: Details in Glassmorphism Card */}
        <div className="flex flex-col justify-center items-center md:items-start w-full md:w-1/2 md:pl-12">
          <div className="w-full max-w-xl shadow-2xl tilt-card rounded-2xl group">
            <SkewCardWrapper gradientFrom="#9d00ff" gradientTo="#ffbc00" className="h-full">
              <div className="relative z-20 select-text cursor-text">
                <div className="mb-3 md:mb-5">
                    <p className="text-lg sm:text-xl md:text-2xl lg:text-[26px] font-display font-extrabold text-white mb-1.5 md:mb-2 leading-snug tracking-tight uppercase selection:bg-accent selection:text-charcoal-900">
                      NADAR SARASWATHI COLLEGE OF ENGINEERING AND TECHNOLOGY
                    </p>
                    <p className="text-xs md:text-sm font-mono font-medium text-white/75 tracking-[0.2em] uppercase selection:bg-accent selection:text-charcoal-900">
                      THENI, TAMIL NADU
                    </p>
                </div>

                {/* Highlighted Degree, Batch & Designer Block */}
                <div className="mb-4 md:mb-6 p-3.5 md:p-5 rounded-xl bg-white/[0.06] border border-accent/40 shadow-inner space-y-2.5 md:space-y-3">
                  <p className="text-base md:text-lg font-display font-bold text-white tracking-wide uppercase selection:bg-accent selection:text-charcoal-900">
                    B.E ENGINEERING IN CIVIL
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs md:text-sm font-mono font-bold text-charcoal-900 bg-accent px-3.5 py-1.5 rounded-full tracking-wider uppercase shadow-sm selection:bg-white selection:text-charcoal-900">
                      2023 - 2027 BATCH
                    </span>
                    <span className="text-xs md:text-sm font-mono font-bold text-accent bg-accent/15 border border-accent/50 px-3.5 py-1.5 rounded-full tracking-widest uppercase selection:bg-accent selection:text-charcoal-900">
                      DESIGNER
                    </span>
                  </div>
                </div>

                <div className="w-full">
                  <span className="text-xs font-mono font-semibold text-white/70 border-b border-white/15 pb-2.5 mb-4 block tracking-[0.2em] uppercase selection:bg-accent selection:text-charcoal-900">
                    RELEVANT FOCUS
                  </span>
                  <div className="flex flex-wrap gap-2 md:gap-2.5">
                    {['Structural Analysis', 'Quantity Estimation', 'Construction Planning', 'Surveying'].map((item, idx) => (
                      <span key={idx} className="text-xs md:text-[13px] font-mono font-medium text-white/90 bg-white/10 px-3.5 py-2 rounded-md border border-white/15 hover:border-accent/40 hover:text-white transition-colors uppercase selection:bg-accent selection:text-charcoal-900">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SkewCardWrapper>
          </div>
        </div>

      </div>
    </div>
  );
}
