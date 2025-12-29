
import React, { useState, useEffect, useRef } from 'react';
import BlackholeBackground from './components/BlackholeBackground';
import BrowserFrame from './components/BrowserFrame';
import AnimatedText from './components/AnimatedText';

// Internal Interfaces for clarity
interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  imageUrl: string;
  secondaryImages: string[];
  year: string;
  details: string;
  sections: { title: string; content: string }[];
}

interface Skill {
  id: string;
  name: string;
  icon: string;
  level: string;
  description: string;
  imageUrl: string;
  tools: string[];
}

const CodePenEmbed: React.FC = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://public.codepenassets.com/embed/index.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      const existingScript = document.querySelector('script[src="https://public.codepenassets.com/embed/index.js"]');
      if (existingScript) document.body.removeChild(existingScript);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-black flex items-center justify-center pointer-events-auto">
      <div className="w-[150%] h-[150%] transform scale-[1.35] transform-gpu origin-center">
        <p 
          className="codepen" 
          data-height="100%" 
          data-theme-id="dark" 
          data-default-tab="result" 
          data-slug-hash="wBKvJxd" 
          data-pen-title="Three.js Black Hole" 
          data-user="VoXelo" 
          style={{ height: '100%', width: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', margin: '0', padding: '0', background: 'black', overflow: 'hidden' }}
        >
          <span>See the Pen <a href="https://codepen.io/VoXelo/pen/wBKvJxd">Three.js Black Hole</a> by Techartist on CodePen.</span>
        </p>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isEntered, setIsEntered] = useState(false);
  const [isEnteringContent, setIsEnteringContent] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedItem, setSelectedItem] = useState<{ type: 'project' | 'skill', data: any } | null>(null);
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  const personalData = {
    name: "Bintang Faishal",
    birth: "Malang, 4 August 2007",
    bio: "I'm a Graphic Designer from Malang, East Java, Indonesia and currently i'm pursuing my Highschool at SMAN 3 Jakarta. Mostly I blend my works with things that interest me, and I think that's the key of my creative work. I indicate myself in creative thinking as my best value, trend? meh, i like to think what other people may not think, cause my introverted self can't stand basic idea.",
    education: [
      { year: "2023", school: "SMAIS Malang" },
      { year: "2024 - Present", school: "SMAN 3 Jakarta" }
    ],
    expertise: "Design Visual",
    tools: ["Figma", "After Effect", "Photoshop", "Illustrator"],
    profileImages: [
      "https://i.ibb.co.com/1GJgGmpG/profile-1.webp",
      "https://i.ibb.co.com/nsbq8Xpt/profile-2.webp",
      "https://i.ibb.co.com/Vc2zrDq9/profile-3.jpg"
    ]
  };

  const projects: Project[] = [
    {
      id: 'teras',
      title: 'TERAS',
      subtitle: 'Teladan Art And Sport',
      year: '2025',
      description: 'Co-head design for the prestigious school festival. Leading visual strategy and brand identity.',
      tags: ['Creative Direction', 'Branding', 'Event'],
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
      secondaryImages: ['https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop', 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2529&auto=format&fit=crop'],
      details: 'Visual Identity, Social Media Campaign',
      sections: [{ title: "Executive Role", content: "Leading the creative team for TERAS 2025." }]
    },
    {
      id: 'tera',
      title: 'TERA',
      subtitle: 'Teladan Opera',
      year: '2024',
      description: 'Head of IT design & documentation. Crafting digital experiences for large-scale stage productions.',
      tags: ['IT Design', 'Production'],
      imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2670&auto=format&fit=crop',
      secondaryImages: ['https://images.unsplash.com/photo-1492619375914-88005aa9ee5f?q=80&w=2670&auto=format&fit=crop'],
      details: 'Digital Production, IT Integration',
      sections: [{ title: "Technical Leadership", content: "Managed digital integration for live opera." }]
    }
  ];

  const skills: Skill[] = [
    { id: 'visual-design', name: 'Visual Design', icon: '🎨', level: 'Expert', description: 'Creating cohesive visual identities.', imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2564&auto=format&fit=crop', tools: ['Figma', 'Illustrator'] },
    { id: 'motion-graphics', name: 'Motion Graphics', icon: '📽️', level: 'Advanced', description: 'Bringing designs to life.', imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop', tools: ['After Effects', 'Premiere Pro'] }
  ];

  const handleEnter = () => {
    setIsEnteringContent(true);
    setTimeout(() => { setIsEntered(true); setIsEnteringContent(false); }, 800);
  };

  const scrollToSection = (id: string) => {
    if (selectedItem) setSelectedItem(null);
    const el = document.getElementById(id);
    if (el && viewportRef.current) {
      viewportRef.current.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !isEntered) return;
    const handleScroll = () => {
      const sections = ['home', 'selected-works', 'skills', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && viewport.scrollTop >= el.offsetTop - 300) current = section;
      }
      setActiveSection(current);
    };
    viewport.addEventListener('scroll', handleScroll);
    return () => viewport.removeEventListener('scroll', handleScroll);
  }, [isEntered]);

  useEffect(() => {
    if (!isEntered) return;
    const interval = setInterval(() => setCurrentProfileIndex((prev) => (prev + 1) % personalData.profileImages.length), 5000);
    return () => clearInterval(interval);
  }, [isEntered]);

  return (
    <div className="min-h-screen font-['Manrope'] text-white selection:bg-white/20 bg-[#0a0a0a] overflow-hidden">
      <BlackholeBackground />
      
      {showEasterEgg && (
        <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center animate-in fade-in duration-700 px-4 md:px-10">
          <div className="relative w-full max-w-[1200px] aspect-video md:aspect-[21/9] border border-[#8BAAFF]/40 overflow-hidden shadow-[0_0_100px_rgba(139,170,255,0.1)] bg-black">
            <CodePenEmbed />
            <div className="absolute inset-0 z-[10001] pointer-events-none p-6 md:p-14 flex flex-col justify-between">
              <div className="animate-in slide-in-from-left duration-1000">
                <p className="text-[8px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.5em] mb-2">Event Horizon Detected</p>
                <h2 className="text-[32px] md:text-[64px] font-black font-['Comfortaa'] uppercase tracking-tighter leading-none">Singularity.</h2>
              </div>
              <div className="flex justify-center pointer-events-auto">
                <button onClick={() => setShowEasterEgg(false)} className="px-10 py-4 glass border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-white hover:text-black transition-all">Return to Reality</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isEntered && (
        <nav className={`fixed top-8 left-1/2 -translate-x-1/2 z-[1500] glass px-8 py-4 rounded-full flex gap-10 items-center border border-white/5 shadow-3xl transition-all duration-700 ${selectedItem || showEasterEgg ? 'opacity-0 pointer-events-none -translate-y-10' : 'opacity-100'}`}>
          {['home', 'selected-works', 'skills', 'contact'].map((id) => (
            <button key={id} onClick={() => scrollToSection(id)} className={`relative text-[10px] font-black uppercase tracking-[0.3em] transition-all ${activeSection === id ? 'text-white' : 'text-white/30 hover:text-white/70'}`}>
              @{id.split('-')[0]}
              {activeSection === id && <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]"></span>}
            </button>
          ))}
        </nav>
      )}

      <main className={`relative z-10 w-full transition-all duration-1000 flex items-center justify-center ${isFullScreen ? 'p-0' : 'p-4 md:p-12 min-h-screen'}`}>
        {!isEntered ? (
          <div className={`flex flex-col items-center justify-center text-center max-w-2xl px-4 transition-all duration-1000 ${isEnteringContent ? 'opacity-0 scale-95 blur-3xl' : 'opacity-100 scale-100'}`}>
            <div className="mb-8 inline-block px-5 py-2 glass rounded-full border border-white/10">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Portfolio Atmosphere v3.5</span>
            </div>
            <AnimatedText text={personalData.name} className="text-[48px] md:text-[92px] font-black mb-12 leading-none uppercase font-['Comfortaa']" />
            <button onClick={handleEnter} className="group px-12 py-6 bg-white text-black text-[12px] font-black uppercase tracking-[0.4em] rounded-full hover:scale-105 transition-all shadow-2xl">Initialize Workspace</button>
          </div>
        ) : (
          <BrowserFrame onClose={() => setIsEntered(false)} onFullScreen={() => setIsFullScreen(!isFullScreen)} isFullScreen={isFullScreen}>
            <div ref={viewportRef} className="h-full overflow-y-auto custom-scrollbar bg-black/50 scroll-smooth">
              <section id="home" className={`min-h-full flex flex-col justify-center px-6 md:px-24 py-24 transition-all duration-1000 ${activeSection === 'home' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 blur-md'}`}>
                <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                  <div className="lg:col-span-7 space-y-12">
                    <h1 className="text-[56px] md:text-[110px] font-black leading-[0.85] font-['Comfortaa'] uppercase">Bintang<br/><span className="text-white/30">Faishal.</span></h1>
                    <p className="text-white/60 text-xl md:text-2xl leading-relaxed max-w-3xl font-medium">{personalData.bio}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-white/5 pt-16">
                      <div><p className="text-[10px] font-black uppercase text-white/20 mb-3 tracking-widest">Origin</p><p className="text-lg font-bold text-white/90">{personalData.birth}</p></div>
                      <div><p className="text-[10px] font-black uppercase text-white/20 mb-3 tracking-widest">Expertise</p><p className="text-[24px] font-black text-white uppercase font-['Comfortaa']">{personalData.expertise}</p></div>
                    </div>
                  </div>
                  <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                    <div onClick={() => setCurrentProfileIndex((prev) => (prev + 1) % personalData.profileImages.length)} className="relative group w-[280px] h-[380px] md:w-[480px] md:h-[640px] cursor-pointer">
                      <div className="absolute top-0 left-0 w-full h-full bg-white/5 border border-white/10 rounded-[4rem] -z-10 group-hover:translate-x-10 group-hover:translate-y-10 group-hover:rotate-6 transition-all duration-700"></div>
                      <div className="relative w-full h-full rounded-[4rem] overflow-hidden border border-white/20 shadow-3xl">
                        {personalData.profileImages.map((img, i) => (
                          <img key={i} src={img} className={`absolute inset-0 w-full h-full object-cover grayscale transition-all duration-1000 ${currentProfileIndex === i ? 'opacity-100 scale-110' : 'opacity-0'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="selected-works" className={`px-6 md:px-24 py-40 border-t border-white/5 transition-all duration-1000 ${activeSection === 'selected-works' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 blur-md'}`}>
                <div className="max-w-[1440px] mx-auto">
                  <h2 className="text-[48px] md:text-[120px] font-black font-['Comfortaa'] uppercase mb-32 leading-none">Selected Works.</h2>
                  <div className="grid grid-cols-1 gap-40">
                    {projects.map((p, idx) => (
                      <div key={p.id} onClick={() => setSelectedItem({ type: 'project', data: p })} className={`group cursor-pointer flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-20 items-center`}>
                        <div className="w-full lg:w-3/5 aspect-[4/3] rounded-[4rem] overflow-hidden glass border border-white/10 relative">
                          <img src={p.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
                          <div className="absolute top-10 right-10 px-6 py-2 glass rounded-full border border-white/15 text-[12px] font-black">{p.year}</div>
                        </div>
                        <div className="w-full lg:w-2/5 space-y-8">
                          <h3 className="text-[42px] md:text-[80px] font-black uppercase font-['Comfortaa'] leading-none">{p.title}</h3>
                          <p className="text-white/60 text-lg leading-relaxed">{p.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="skills" className={`px-6 md:px-24 py-40 border-t border-white/5 transition-all duration-1000 ${activeSection === 'skills' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 blur-md'}`}>
                <div className="max-w-[1440px] mx-auto">
                  <h2 className="text-[48px] md:text-[120px] font-black font-['Comfortaa'] uppercase mb-32 leading-none">Skills.</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                    {skills.map(skill => (
                      <div key={skill.id} className="group glass p-16 rounded-[4rem] border border-white/5 hover:border-white/20 transition-all">
                        <div className="flex justify-between items-start mb-12">
                          <span className="text-8xl">{skill.icon}</span>
                          <span className="px-6 py-2 glass rounded-full border border-white/10 text-[11px] font-black uppercase tracking-widest">{skill.level}</span>
                        </div>
                        <h3 className="text-[42px] font-black uppercase font-['Comfortaa'] mb-6">{skill.name}</h3>
                        <p className="text-white/40 text-xl leading-relaxed">{skill.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <footer id="contact" className={`px-6 md:px-24 py-40 bg-black border-t border-white/10 text-center transition-all duration-1000 ${activeSection === 'contact' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 blur-md'}`}>
                <h2 className="text-[56px] md:text-[140px] font-black font-['Comfortaa'] mb-20 uppercase leading-none">Contact.</h2>
                <p className="text-white/40 text-2xl mb-40 max-w-3xl mx-auto italic">Open for global collaborations and radical design challenges.</p>
                <div className="flex justify-center gap-6 mb-40">
                  <a href="#" className="w-20 h-20 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all border border-white/10 shadow-xl">IG</a>
                  <a href="#" className="w-20 h-20 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all border border-white/10 shadow-xl">WA</a>
                  <a href="#" className="w-20 h-20 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all border border-white/10 shadow-xl">TK</a>
                </div>
                <div className="pt-20 border-t border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <p className="text-[10px] font-black text-white/10 tracking-[0.6em] uppercase">© 2025 BINTANG FAISHAL</p>
                    <div onClick={() => setShowEasterEgg(true)} className="w-4 h-4 rounded-full bg-white/20 hover:bg-white animate-pulse cursor-pointer transition-all"></div>
                  </div>
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Minimalist v3.5</span>
                </div>
              </footer>
            </div>
          </BrowserFrame>
        )}
      </main>
    </div>
  );
};

export default App;
