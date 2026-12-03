import React from 'react';

export function SkewCardWrapper({ 
  children, 
  gradientFrom = '#ffbc00', 
  gradientTo = '#ff0058',
  className = ''
}) {
  return (
    <div className={`group relative w-full h-full transition-all duration-500 ${className}`}>
      
      {/* Skewed gradient panels - Base Panel */}
      <span
        className="absolute top-0 left-[15%] w-[40%] h-full rounded-2xl transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[5%] group-hover:w-[90%] pointer-events-none opacity-40 group-hover:opacity-70"
        style={{
          background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})`,
        }}
      />
      {/* Skewed gradient panels - Blurred Glow Panel */}
      <span
        className="absolute top-0 left-[15%] w-[40%] h-full rounded-2xl transform skew-x-[15deg] blur-[30px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[5%] group-hover:w-[90%] pointer-events-none opacity-30 group-hover:opacity-50"
        style={{
          background: `linear-gradient(315deg, ${gradientFrom}, ${gradientTo})`,
        }}
      />

      {/* Animated blurs */}
      <span className="pointer-events-none absolute inset-0 z-10 rounded-2xl overflow-hidden">
        <span className="absolute top-0 left-0 w-0 h-0 rounded-full opacity-0 bg-white/10 backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-700 animate-blob group-hover:-top-[30px] group-hover:left-[30px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-20" />
        <span className="absolute bottom-0 right-0 w-0 h-0 rounded-full opacity-0 bg-white/10 backdrop-blur-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-700 animate-blob animation-delay-1000 group-hover:-bottom-[30px] group-hover:right-[30px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-20" />
      </span>

      {/* Content - Dark Glass Layer */}
      <div className="relative z-20 w-full h-full bg-[#0A0A0A]/85 backdrop-blur-md shadow-lg rounded-2xl border border-white/10 transition-all duration-500 group-hover:-translate-x-[10px] group-hover:-translate-y-[5px] group-hover:border-white/20 flex flex-col justify-between py-6 px-8 md:py-8 md:px-10">
        {children}
      </div>
    </div>
  );
}
