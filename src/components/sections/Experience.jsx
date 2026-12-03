import React from 'react';
import { ScannerCardStream } from '../ui/ScannerCardStream';

export function Experience() {
  const experiences = [
    {
      date: "20 JAN 2025 — 20 FEB 2025", role: "SITE SUPERVISION",
      company: "PRALAVE ARCHITECTURE",
      image: "/experience/site-supervision.jpg",
      desc: ["Supported daily site supervision and coordinated construction activities.", "Assisted in preparing structural drawings using AutoCAD."]
    },
    {
      date: "18 DEC 2025 — 20 JAN 2026", role: "RCC DESIGN INTERN",
      company: "PRO DESIGNA CONSULTANTS",
      image: "/experience/rcc-design.jpg",
      desc: ["Assisted in RCC design, load calculations, and reinforcement detailing.", "Prepared structural design calculations under senior guidance."]
    },
    {
      date: "04 JUN 2026 — 28 JUN 2026", role: "STEEL STRUCTURAL",
      company: "BANYAN CONSULTANTS",
      image: "/experience/steel-structural.jpg",
      desc: ["Worked on steel, PEB, and space frame structures.", "Prepared structural detailing using STAAD Pro and AutoCAD."]
    }
  ];

  const cardsData = experiences.map((exp, i) => (
    <div key={i} className="h-full flex flex-col relative z-20 whitespace-normal">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="mb-3 flex items-start">
            <span className="text-xs md:text-[13px] font-mono text-[#D4FF00] font-semibold bg-[#D4FF00]/15 px-3 py-1 rounded-full border border-[#D4FF00]/40 tracking-wider whitespace-nowrap">
              {exp.date}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-display font-extrabold text-white tracking-tight mb-1.5 uppercase leading-snug group-hover:text-[#D4FF00] transition-colors">
            {exp.role}
          </h3>

          <p className="text-xs md:text-sm font-mono font-semibold text-white/80 tracking-wider uppercase">
            {exp.company}
          </p>
        </div>

        <div className="relative w-32 h-24 md:w-40 md:h-28 rounded-xl overflow-hidden border border-white/15 shrink-0 shadow-lg bg-black/50">
          <img
            src={exp.image}
            alt={exp.role}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-white/10">
        <ul className="text-sm md:text-[15px] font-sans text-white/95 leading-relaxed list-none space-y-2.5">
          {exp.desc.map((d, j) => (
            <li key={j} className="relative pl-4 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-[#D4FF00] before:rounded-full">
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  ));

  return (
    <div id="section-4-exp" className="exp-container absolute inset-0 w-full h-screen max-h-screen relative flex flex-col justify-center items-center overflow-hidden pointer-events-none opacity-0 translate-y-10 blur-[8px]">

      {/* GSAP dummy lines to avoid ScrollManager errors if they were expected */}
      <div className="exp-main-line hidden"></div>
      <div className="exp-node hidden"></div>

      <div className="w-full max-w-6xl px-6 md:px-16 pt-16 flex flex-col z-20">

        {/* Header */}
        <div className="flex items-end gap-3 md:gap-4 mb-6 md:mb-10 w-full relative z-20">
          <span className="font-display text-4xl md:text-5xl font-black text-accent leading-none">04</span>
          <span className="font-display text-xl md:text-3xl font-bold text-white tracking-[0.2em] uppercase leading-none pb-0.5 md:pb-1">
            <span className="text-white/30 mr-2 md:mr-3">/</span> EXPERIENCE
          </span>
        </div>

      </div>

      {/* Scanner Stream (Full Screen Width) */}
      <div className="w-full flex-grow relative flex items-center justify-center">
        <ScannerCardStream
          cardsData={cardsData}
          initialSpeed={300}
          direction={1}
          repeat={6}
          cardGap={40}
        />
      </div>

    </div>
  );
}
