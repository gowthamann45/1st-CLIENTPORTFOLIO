import React from 'react';
import { SkewCardWrapper } from '../ui/SkewCardWrapper';

export function Projects({ onOpenProject }) {
  const handleProjectClick = (e, projectId) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    if (onOpenProject) {
      e.preventDefault();
      onOpenProject(projectId);
    }
  };

  return (
    <div className="proj-container absolute inset-0 w-full h-screen max-h-screen flex flex-col justify-start pt-20 md:pt-8 md:justify-center items-center pointer-events-none opacity-0 overflow-hidden px-5 md:px-[5%] py-4 md:py-8">
      <div className="proj-grid w-full max-w-[1200px] flex flex-col gap-4 md:gap-8">
        
        {/* Header */}
        <div className="flex items-end gap-3 md:gap-4 mb-2 md:mb-10 w-full">
          <span className="font-display text-4xl md:text-5xl font-black text-accent leading-none">05</span>
          <span className="font-display text-xl md:text-3xl font-bold text-white tracking-[0.2em] uppercase leading-none pb-0.5 md:pb-1">
            <span className="text-white/30 mr-2 md:mr-3">/</span> SELECTED PROJECTS
          </span>
        </div>

        {/* Featured Project 01 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch">
          <div className="md:col-span-8 group interactive-hover tilt-card rounded-2xl overflow-hidden bg-black/50 backdrop-blur-sm border border-white/15 hover:border-accent/40 transition-colors duration-300" data-cursor="VIEW PROJECT">
               <div className="h-full min-h-[190px] md:min-h-[300px] relative flex flex-col justify-end p-5 md:p-8 overflow-hidden">
                  <img
                    src="/projects/sustainable-ventilation.jpg"
                    alt="Sustainable Ventilation System"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15 z-10 pointer-events-none"></div>
                  <div className="relative z-20">
                      <h3 className="text-2xl md:text-4xl font-display font-bold text-white mb-4 leading-[0.95] drop-shadow-md">
                        <span className="block">SUSTAINABLE VENTILATION</span>
                        <span className="block text-accent">SYSTEM</span>
                      </h3>
                      <div className="flex flex-wrap gap-2 md:gap-3">
                          <span className="border border-white/20 px-3 py-1 text-[10px] md:text-xs font-mono text-white/85 bg-black/60 backdrop-blur-sm rounded-full uppercase select-text cursor-text selection:bg-accent selection:text-charcoal-900">PASSIVE COOLING</span>
                          <span className="border border-white/20 px-3 py-1 text-[10px] md:text-xs font-mono text-white/85 bg-black/60 backdrop-blur-sm rounded-full uppercase select-text cursor-text selection:bg-accent selection:text-charcoal-900">GREEN BUILDING</span>
                      </div>
                  </div>
               </div>
          </div>
          <div className="md:col-span-4 tilt-card rounded-2xl overflow-hidden group bg-[#0F0F0F]/85 backdrop-blur-md border border-white/15 hover:border-accent/40 hover:bg-[#141414]/90 transition-colors duration-300 select-text">
               <div className="h-full flex flex-col justify-between p-6 md:p-8">
                 <div className="mb-6 md:mb-8 select-text cursor-text">
                   <span className="text-xs font-mono text-accent/90 font-semibold mb-4 block tracking-widest border-b border-white/15 pb-2 uppercase select-text cursor-text selection:bg-accent selection:text-charcoal-900">01 / SUSTAINABILITY</span>
                   <p className="text-sm md:text-base text-white/90 leading-relaxed font-sans select-text cursor-text selection:bg-accent selection:text-charcoal-900">
                      Designed a passive-cooling wall structure to improve natural airflow, applying green-building principles to reduce reliance on mechanical ventilation.
                   </p>
                 </div>
                 <a
                   href="?project=sustainable-ventilation"
                   onClick={(e) => handleProjectClick(e, 'sustainable-ventilation')}
                   className="inline-block text-xs font-mono tracking-widest text-black bg-white px-4 py-3 rounded hover:bg-[#ffcf4d] hover:border hover:border-[rgba(255,0,88,0.4)] hover:shadow-md transition-colors w-fit uppercase magnetic cursor-pointer relative z-30"
                   data-magnetic
                 >
                   VIEW PROJECT 
                 </a>
               </div>
          </div>
        </div>

        {/* Featured Project 02 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch mt-2">
          <div className="md:col-span-4 order-2 md:order-1 tilt-card rounded-2xl overflow-hidden group bg-[#0F0F0F]/85 backdrop-blur-md border border-white/15 hover:border-accent/40 hover:bg-[#141414]/90 transition-colors duration-300 select-text">
               <div className="h-full flex flex-col justify-between p-6 md:p-8">
                 <div className="mb-6 md:mb-8 select-text cursor-text">
                   <span className="text-xs font-mono text-accent/90 font-semibold mb-4 block tracking-widest border-b border-white/15 pb-2 uppercase select-text cursor-text selection:bg-accent selection:text-charcoal-900">02 / STRUCTURAL SYSTEM</span>
                   <p className="text-sm md:text-base text-white/90 leading-relaxed font-sans select-text cursor-text selection:bg-accent selection:text-charcoal-900">
                      Researched a low-cost shell-structure housing technique aimed at reducing material use and construction time versus conventional RCC framing.
                   </p>
                 </div>
                 <a
                   href="?project=binshell-housing"
                   onClick={(e) => handleProjectClick(e, 'binshell-housing')}
                   className="inline-block text-xs font-mono tracking-widest text-black bg-white px-4 py-3 rounded hover:bg-[#ffcf4d] hover:border hover:border-[rgba(255,0,88,0.4)] hover:shadow-md transition-colors w-fit uppercase magnetic cursor-pointer relative z-30"
                   data-magnetic
                 >
                   VIEW PROJECT 
                 </a>
               </div>
          </div>
          <div className="md:col-span-8 group interactive-hover tilt-card rounded-2xl overflow-hidden order-1 md:order-2 bg-black/50 backdrop-blur-sm border border-white/15 hover:border-accent/40 transition-colors duration-300" data-cursor="VIEW PROJECT">
               <div className="h-full min-h-[190px] md:min-h-[300px] relative flex flex-col justify-end p-5 md:p-8 overflow-hidden">
                  <img
                    src="/projects/binshell-housing.jpg"
                    alt="Binshell Home Construction Method"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15 z-10 pointer-events-none"></div>
                  <div className="relative z-20">
                      <h3 className="text-2xl md:text-4xl font-display font-bold text-white mb-4 leading-[0.95] drop-shadow-md">
                        <span className="block">BINSHELL HOME</span>
                        <span className="block text-accent">CONSTRUCTION METHOD</span>
                      </h3>
                      <div className="flex flex-wrap gap-2 md:gap-3">
                          <span className="border border-white/20 px-3 py-1 text-[10px] md:text-xs font-mono text-white/85 bg-black/60 backdrop-blur-sm rounded-full uppercase select-text cursor-text selection:bg-accent selection:text-charcoal-900">LOW-COST HOUSING</span>
                          <span className="border border-white/20 px-3 py-1 text-[10px] md:text-xs font-mono text-white/85 bg-black/60 backdrop-blur-sm rounded-full uppercase select-text cursor-text selection:bg-accent selection:text-charcoal-900">SHELL STRUCTURE</span>
                      </div>
                  </div>
               </div>
          </div>
        </div>

      </div>
    </div>
  );
}
