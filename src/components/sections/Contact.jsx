import React from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';

export function Contact() {
  return (
    <div id="section-4-contact" className="contact-container absolute inset-0 w-full h-screen max-h-screen flex flex-col items-center justify-center pointer-events-none opacity-0 translate-y-10 blur-[5px] overflow-hidden px-5 md:px-[5%] py-6 md:py-8">
      <div className="text-center w-full max-w-4xl relative z-10 flex flex-col items-center">

        <span className="text-[10px] md:text-xs font-mono text-white/50 block mb-4 md:mb-10 tracking-[0.3em] uppercase">07 / <span className="text-accent font-bold">CONTACT</span></span>

        <h2 className="c-title text-4xl sm:text-7xl md:text-[90px] font-display font-bold leading-[0.9] tracking-tight mb-6 md:mb-16 uppercase">
          <span className="line-wrapper block"><span className="line-inner block text-white">LET'S BUILD</span></span>
          <span className="line-wrapper block"><span className="line-inner block text-white">SOMETHING</span></span>
          <span className="line-wrapper block"><span className="line-inner block text-accent">THAT LASTS.</span></span>
        </h2>

        <div className="flex flex-col md:flex-row justify-between items-center gap-5 md:gap-12 mb-6 md:mb-16 max-w-2xl mx-auto w-full bg-charcoal-900/40 backdrop-blur-md border border-white/5 p-5 md:p-8 lg:p-10 rounded-3xl shadow-2xl">

          <div className="flex flex-col items-center md:items-start text-[10px] md:text-xs font-mono text-white/50 space-y-2 uppercase">
            <span className="tracking-[0.2em] text-white/80">DINDIGUL, INDIA</span>
            <span className="tracking-[0.2em]">624211</span>
          </div>

          <div className="flex justify-center gap-4 md:gap-6">
            <a href="https://wa.me/918523980477" target="_blank" rel="noopener noreferrer" className="c-btn scale-50 opacity-0 group flex flex-col items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/10 hover:border-accent hover:bg-accent/10 transition-all interactive-hover magnetic bg-black/40 backdrop-blur-sm" data-cursor="OPEN" data-magnetic>
              <Phone size={20} className="text-white/80 group-hover:text-accent group-hover:-translate-y-[2px] transition-transform mb-1 md:mb-1.5" strokeWidth={1.5} />
              <span className="text-[8px] md:text-[9px] font-mono tracking-widest text-white/50 group-hover:text-accent">PHONE</span>
            </a>

            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=iyyanathan2005@gmail.com" target="_blank" rel="noopener noreferrer" className="c-btn scale-50 opacity-0 group flex flex-col items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/10 hover:border-accent hover:bg-accent/10 transition-all interactive-hover magnetic bg-black/40 backdrop-blur-sm" data-cursor="OPEN" data-magnetic>
              <Mail size={20} className="text-white/80 group-hover:text-accent group-hover:-translate-y-[2px] transition-transform mb-1 md:mb-1.5" strokeWidth={1.5} />
              <span className="text-[8px] md:text-[9px] font-mono tracking-widest text-white/50 group-hover:text-accent">EMAIL</span>
            </a>

            <a href="https://linkedin.com/in/iyyanathan-m-8705382a3" target="_blank" rel="noopener noreferrer" className="c-btn scale-50 opacity-0 group flex flex-col items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/10 hover:border-accent hover:bg-accent/10 transition-all interactive-hover magnetic bg-black/40 backdrop-blur-sm" data-cursor="OPEN" data-magnetic>
              <ArrowUpRight size={20} className="text-white/80 group-hover:text-accent group-hover:-translate-y-[2px] transition-transform mb-1 md:mb-1.5" strokeWidth={1.5} />
              <span className="text-[8px] md:text-[9px] font-mono tracking-widest text-white/50 group-hover:text-accent">LINKEDIN</span>
            </a>
          </div>
        </div>

        <div className="text-[10px] md:text-xs font-mono text-white/30 tracking-[0.4em] uppercase">
          ENGLISH · FLUENT
        </div>
      </div>
    </div>
  );
}
