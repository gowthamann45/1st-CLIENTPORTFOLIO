import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, Layers, CheckCircle2, Compass } from 'lucide-react';
import { projectsData } from '../data/projectsData';

export function ProjectDetailPage({ projectId, onNavigateProject, onBackToPortfolio, isOverlay = false }) {
  const project = projectsData.find((p) => p.id === projectId) || projectsData[0];
  const otherProjects = projectsData.filter((p) => p.id !== project.id);
  const pageRef = useRef(null);

  useEffect(() => {
    if (isOverlay && pageRef.current) {
      pageRef.current.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
    document.title = `${project.title} | IYYANATHAN`;
  }, [project, isOverlay]);

  return (
    <div
      ref={pageRef}
      onWheel={(e) => {
        if (isOverlay) e.stopPropagation();
      }}
      className={`${
        isOverlay ? 'fixed inset-0 z-[9500] overflow-y-auto' : 'min-h-screen relative overflow-x-hidden'
      } w-full bg-charcoal-900 text-offwhite selection:bg-accent selection:text-charcoal-900`}
    >
      {/* Subtle Background Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 flex w-full h-full px-8 md:px-[10%] opacity-15">
        <div className="w-full h-full grid grid-cols-4 md:grid-cols-12 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-full border-r border-white/10 first:border-l hidden md:block"></div>
          ))}
        </div>
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-charcoal-900/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-2.5 text-xs md:text-sm font-mono tracking-widest uppercase text-white/85 hover:text-accent transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            BACK TO PORTFOLIO
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-white/50 tracking-widest uppercase hidden sm:inline">
              IYYANATHAN / CIVIL ENGINEERING
            </span>
            <span className="text-xs font-mono font-bold text-charcoal-900 bg-accent px-3 py-1 rounded-full tracking-widest">
              PROJECT {project.number}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-16 space-y-12 md:space-y-16">
        {/* Hero Header */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs md:text-sm font-mono font-semibold text-accent tracking-[0.25em] uppercase">
              {project.category}
            </span>
            <span className="text-white/25">•</span>
            <span className="text-xs font-mono text-white/60 tracking-widest uppercase">
              PREVIEW / PLACEHOLDER DETAILS (READY FOR ACTUAL DATA)
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold leading-[0.98] tracking-tight uppercase text-white select-text cursor-text">
            {project.shortTitle}{' '}
            <span className="text-accent">{project.accentTitle}</span>
          </h1>

          <p className="text-base md:text-xl text-white/80 font-sans max-w-3xl leading-relaxed select-text cursor-text">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-white/15 px-3.5 py-1.5 text-xs font-mono text-white/90 bg-white/5 rounded-full uppercase tracking-wider select-text cursor-text"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Project Hero Visual */}
        <section className="rounded-2xl overflow-hidden border border-white/15 bg-black/50 shadow-2xl relative">
          <div className="aspect-[16/9] md:aspect-[21/9] w-full relative overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-black/20 pointer-events-none" />
          </div>
        </section>

        {/* Quick Metadata Strip */}
        <section
          className={`grid gap-4 ${
            project.meta.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'
          }`}
        >
          {project.meta.map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1.5 select-text cursor-text"
            >
              <span className="text-[11px] font-mono text-accent/90 tracking-[0.2em] uppercase block">
                {item.label}
              </span>
              <p className="text-sm md:text-base font-sans font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Overview & Technical Specs */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-white/[0.04] border border-white/10 space-y-5 select-text cursor-text">
            <div className="flex items-center gap-2.5 text-accent font-mono text-xs tracking-[0.2em] uppercase">
              <Compass size={16} />
              PROJECT OVERVIEW
            </div>
            <p className="text-base md:text-lg text-white/90 leading-relaxed font-sans">
              {project.overview}
            </p>
            <p className="text-sm md:text-base text-white/75 leading-relaxed font-sans border-l-2 border-accent/60 pl-4">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-5 p-6 md:p-8 rounded-2xl bg-white/[0.04] border border-white/10 space-y-5 select-text cursor-text">
            <div className="flex items-center gap-2.5 text-accent font-mono text-xs tracking-[0.2em] uppercase">
              <Layers size={16} />
              TECHNICAL SPECIFICATIONS
            </div>
            <div className="divide-y divide-white/10">
              {project.specs.map((spec) => (
                <div key={spec.label} className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-1">
                  <span className="text-[11px] font-mono text-white/50 tracking-widest uppercase">
                    {spec.label}
                  </span>
                  <span className="text-sm md:text-base font-sans font-medium text-white">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Engineering Highlights */}
        <section className="space-y-6">
          <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-wider uppercase">
            KEY ENGINEERING <span className="text-accent">HIGHLIGHTS</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-accent/40 transition-colors space-y-2.5 select-text cursor-text"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-accent tracking-widest">
                    0{idx + 1}
                  </span>
                  <CheckCircle2 size={16} className="text-accent/70" />
                </div>
                <h3 className="text-lg font-display font-bold text-white uppercase">
                  {item.title}
                </h3>
                <p className="text-sm md:text-[15px] text-white/80 leading-relaxed font-sans">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Methodology / Workflow */}
        <section className="p-6 md:p-8 rounded-2xl bg-white/[0.04] border border-white/10 space-y-6 select-text cursor-text">
          <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-wider uppercase">
            DESIGN & RESEARCH <span className="text-accent">WORKFLOW</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.methodology.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl bg-black/30 border border-white/10"
              >
                <span className="shrink-0 w-8 h-8 rounded-full bg-accent/15 border border-accent/40 text-accent font-mono text-xs font-bold flex items-center justify-center">
                  0{idx + 1}
                </span>
                <p className="text-sm md:text-[15px] text-white/85 leading-relaxed font-sans">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Explore Next Project */}
        <section className="pt-4 border-t border-white/10 space-y-5">
          <span className="text-xs font-mono text-white/50 tracking-[0.25em] uppercase block">
            EXPLORE OTHER PROJECT
          </span>
          <div className="grid grid-cols-1 gap-4">
            {otherProjects.map((other) => (
              <a
                key={other.id}
                href={`?project=${other.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateProject(other.id);
                }}
                className="group p-6 md:p-8 rounded-2xl bg-white/[0.04] border border-white/15 hover:border-accent/50 hover:bg-white/[0.07] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-accent tracking-widest uppercase block">
                    {other.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-white group-hover:text-accent transition-colors uppercase">
                    {other.title}
                  </h3>
                  <p className="text-sm text-white/70 font-sans">
                    {other.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-charcoal-900 bg-white group-hover:bg-accent px-4 py-3 rounded uppercase shrink-0 w-fit transition-colors">
                  OPEN PROJECT <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
