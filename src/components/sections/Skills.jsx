import React from 'react';
import { SkewCardWrapper } from '../ui/SkewCardWrapper';

export function Skills() {
  const categories = [
    {
      title: "DESIGN & MODELLING",
      skills: ["AutoCAD", "Revit", "SketchUp", "STAAD PRO", "Primavera P6"]
    },
    {
      title: "STRUCTURES",
      skills: ["PEB Structures", "Space Frame Structures", "Structure Designing", "BIM Modeling"]
    }
  ];

  const gradients = [
    { from: "#ffbc00", to: "#ff0058" },
    { from: "#03a9f4", to: "#ff0058" },
    { from: "#4dff03", to: "#00d0ff" },
    { from: "#ff0058", to: "#9d00ff" }
  ];

  return (
    <div id="section-3" className="w-full h-[400vh] relative">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center">
        <div className="w-full h-full flex items-center justify-center px-8 md:px-[5%] cinematic-vignette pointer-events-none">
        <div id="section-3-content" className="w-full flex flex-col pointer-events-auto max-w-[1200px] mx-auto relative py-12 md:py-16">
          
          {/* Header */}
          <div className="flex items-end gap-3 md:gap-4 mb-8 md:mb-12 w-full relative z-20">
            <span className="font-display text-4xl md:text-5xl font-black text-accent leading-none">03</span>
            <span className="font-display text-xl md:text-3xl font-bold text-white tracking-[0.2em] uppercase leading-none pb-0.5 md:pb-1">
              <span className="text-white/30 mr-2 md:mr-3">/</span> ENGINEERING EXPERTISE
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 flex-1">
            
            {/* Dummy line for GSAP to prevent errors */}
            <div className="s-line hidden"></div>

            {categories.map((cat, idx) => (
              <div key={idx} className="tilt-card rounded-2xl h-full group interactive-hover pointer-events-auto">
                <SkewCardWrapper gradientFrom={gradients[idx % 4].from} gradientTo={gradients[idx % 4].to} className="h-full">
                  
                  <div className="flex justify-between items-start mb-6 md:mb-10 relative z-20">
                    <h3 className="s-head text-lg md:text-2xl font-display font-black tracking-[0.1em] opacity-0 uppercase drop-shadow-md transition-all duration-300">
                      <span className="bg-clip-text text-white group-hover:text-transparent transition-colors duration-300"
                            style={{ backgroundImage: `linear-gradient(to right, ${gradients[idx % 4].from}, ${gradients[idx % 4].to})` }}>
                        {cat.title}
                      </span>
                    </h3>
                    <span className="s-num font-display text-3xl md:text-4xl font-black text-white/5 group-hover:text-white/20 transition-colors opacity-0 leading-none">
                      0{idx + 1}
                    </span>
                  </div>
                  
                  <div className="s-list opacity-0 flex flex-wrap gap-2 md:gap-3 mt-auto relative z-20">
                    {cat.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="border border-white/10 px-3 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs font-sans font-bold tracking-widest text-white/80 group-hover:text-white group-hover:border-white/30 group-hover:bg-white/10 transition-all bg-white/5 backdrop-blur-sm rounded-md uppercase shadow-sm">
                        {skill}
                      </span>
                    ))}
                  </div>

                </SkewCardWrapper>
              </div>
            ))}

          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
