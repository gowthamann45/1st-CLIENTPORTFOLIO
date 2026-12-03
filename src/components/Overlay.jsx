import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Mail, Briefcase, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Overlay() {
  const containerRef = useRef(null);

  useEffect(() => {
    // We create specific ScrollTriggers for each section to animate them in and out
    const sections = [
      { id: '#section-home', start: '0%', end: '20%' },
      { id: '#section-about', start: '25%', end: '45%' },
      { id: '#section-skills', start: '50%', end: '70%' },
      { id: '#section-projects', start: '75%', end: '95%' }
    ];

    sections.forEach(sec => {
      gsap.fromTo(sec.id, 
        { opacity: 0, y: 50 },
        {
          opacity: 1, 
          y: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: sec.start,
            end: sec.end,
            scrub: true,
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const scrollTo = (percentage) => {
    window.scrollTo({
      top: (document.documentElement.scrollHeight - window.innerHeight) * percentage,
      behavior: 'smooth'
    });
  };

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-[48000px] z-10 pointer-events-none">
      
      {/* Navigation - Fixed */}
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-50 pointer-events-auto mix-blend-difference">
        <h1 className="text-xl font-display font-bold tracking-widest text-white">IYYANATHAN</h1>
        <ul className="flex space-x-8 text-sm tracking-widest uppercase font-medium text-white/70">
          <li><button onClick={() => scrollTo(0)} className="hover:text-white transition-colors">Home</button></li>
          <li><button onClick={() => scrollTo(0.35)} className="hover:text-white transition-colors">About</button></li>
          <li><button onClick={() => scrollTo(0.60)} className="hover:text-white transition-colors">Skills</button></li>
          <li><button onClick={() => scrollTo(0.85)} className="hover:text-white transition-colors">Projects</button></li>
          <li><button onClick={() => scrollTo(1)} className="hover:text-white transition-colors">Contact</button></li>
        </ul>
      </nav>

      {/* HOME SECTION */}
      <div id="section-home" className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-auto mix-blend-difference">
        <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-white mb-6">IYYANATHAN</h2>
        <p className="text-xl md:text-2xl font-light text-white/80 tracking-wide">Civil Engineering Portfolio</p>
        <div className="w-16 h-[1px] bg-white/50 mx-auto my-8"></div>
        <p className="text-sm md:text-base text-white/60 tracking-widest uppercase">Designing ideas. Building what lasts.</p>
      </div>

      {/* ABOUT SECTION */}
      <div id="section-about" className="fixed top-1/2 left-1/4 -translate-y-1/2 max-w-xl pointer-events-auto mix-blend-difference opacity-0">
        <h2 className="text-sm tracking-widest uppercase text-white/60 mb-4">About</h2>
        <p className="text-2xl md:text-4xl font-light text-white leading-relaxed">
          A civil engineering student passionate about structural design, construction, infrastructure, and creating practical solutions that stand the test of time.
        </p>
      </div>

      {/* SKILLS / EDUCATION SECTION */}
      <div id="section-skills" className="fixed top-1/2 right-1/4 -translate-y-1/2 max-w-sm pointer-events-auto mix-blend-difference opacity-0">
        <h2 className="text-sm tracking-widest uppercase text-white/60 mb-8">Skills & Education</h2>
        <ul className="space-y-6">
          {['AutoCAD', 'STAAD.Pro', 'Revit', 'Structural Analysis', 'Quantity Estimation', 'Surveying', 'Construction Planning'].map(skill => (
            <li key={skill} className="flex items-center space-x-4">
              <div className="w-2 h-2 rounded-full bg-white/40"></div>
              <span className="text-xl font-light text-white tracking-wide">{skill}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 pt-8 border-t border-white/20">
          <h3 className="text-lg font-medium text-white mb-2">B.E. Civil Engineering</h3>
          <p className="text-white/60 font-light">Focusing on modern structural integrity and sustainable infrastructure design.</p>
        </div>
      </div>

      {/* PROJECTS SECTION */}
      <div id="section-projects" className="fixed top-1/2 left-1/4 -translate-y-1/2 max-w-2xl pointer-events-auto mix-blend-difference opacity-0">
        <h2 className="text-sm tracking-widest uppercase text-white/60 mb-8">Featured Projects</h2>
        <div className="space-y-12">
          <div className="group cursor-pointer">
            <h3 className="text-3xl md:text-5xl font-display font-light text-white mb-4 group-hover:text-white/70 transition-colors">Commercial Complex Structural Analysis</h3>
            <p className="text-white/60 tracking-wide">Comprehensive load testing and material optimization using STAAD.Pro.</p>
          </div>
          <div className="group cursor-pointer">
            <h3 className="text-3xl md:text-5xl font-display font-light text-white mb-4 group-hover:text-white/70 transition-colors">Sustainable Urban Planning</h3>
            <p className="text-white/60 tracking-wide">Infrastructure layout mapping prioritizing natural water flow and green spaces.</p>
          </div>
        </div>
      </div>

      {/* CONTACT SECTION - Fades in near the very end */}
      <div className="absolute bottom-0 left-0 w-full h-[100vh] flex items-center justify-center pointer-events-auto bg-gradient-to-t from-charcoal-900/90 to-transparent">
        <div className="text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-4">IYYANATHAN</h2>
          <p className="text-white/60 mb-12 tracking-widest uppercase text-sm">Civil Engineering Portfolio</p>
          
          <div className="flex justify-center space-x-8">
            <a href="#" className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-charcoal-900 transition-all">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-sm text-white/60 group-hover:text-white transition-colors">Email</span>
            </a>
            <a href="#" className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-charcoal-900 transition-all">
                <Briefcase className="w-6 h-6" />
              </div>
              <span className="text-sm text-white/60 group-hover:text-white transition-colors">LinkedIn</span>
            </a>
            <a href="#" className="flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-charcoal-900 transition-all">
                <Code className="w-6 h-6" />
              </div>
              <span className="text-sm text-white/60 group-hover:text-white transition-colors">GitHub</span>
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
