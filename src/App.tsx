/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Languages, 
  ArrowRight, 
  Sparkles, 
  Maximize2, 
  ExternalLink, 
  ChevronRight, 
  FileText, 
  Github, 
  Download,
  Terminal,
  Heart,
  X
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from './data';
import { Project, ActiveSection } from './types';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactForm from './components/ContactForm';
import LiquidEther from './components/LiquidEther';
import BlurText from './components/BlurText';

export default function App() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [activeSection, setActiveSection] = useState<ActiveSection>('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectFilter, setProjectFilter] = useState<'all' | 'mobile' | 'web' | 'interactive' | 'design-system'>('all');
  const [isFolderOpen, setIsFolderOpen] = useState(false);

  // Track active scroll section
  useEffect(() => {
    const handleScroll = () => {
      const sections: ActiveSection[] = ['hero', 'about', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter projects by category
  const filteredProjects = projectFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === projectFilter);

  // Localization Helpers
  const t = (zhVal: string, enVal: string) => (lang === 'zh' ? zhVal : enVal);

  return (
    <div id="portfolio-root" className="min-h-screen bg-[#F0F1F5] text-neutral-800 antialiased font-sans relative overflow-x-hidden">
      
      {/* Elegant Minimalist Architectural Grid Overlay mimicking luxury blueprint spacing */}
      <div className="absolute inset-y-0 left-1/4 w-[1px] bg-black/[0.035] pointer-events-none z-0" />
      <div className="absolute inset-y-0 left-2/4 w-[1px] bg-black/[0.02] pointer-events-none z-0" />
      <div className="absolute inset-y-0 left-3/4 w-[1px] bg-black/[0.035] pointer-events-none z-0" />
      <div className="absolute inset-x-0 top-0 max-w-7xl mx-auto border-l border-r border-black/[0.04] h-full pointer-events-none z-0" />

      {/* FLOATING HEADER NAVBAR */}
      <header id="portfolio-header" className="fixed top-0 left-0 right-0 z-40 bg-[#F0F1F5]/85 backdrop-blur-xl border-b border-black/[0.06] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          
          {/* Logo brand */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Elegant minimalist stylized mark inspired by agency layouts */}
            <div className="relative w-8 h-8 bg-neutral-900 flex items-center justify-center font-display font-black text-white text-base overflow-hidden transition-all duration-500 group-hover:scale-105 group-hover:bg-blue-600">
              <span className="relative z-10">Z</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="text-left leading-none">
              <span className="font-display font-extrabold text-sm text-neutral-900 tracking-wider block transition-colors group-hover:text-blue-600">
                {lang === 'zh' ? '赵睿达 ✦ RUIDA' : 'RUIDA ZHAO ✦'}
              </span>
              <span className="text-[9px] font-mono text-neutral-500 font-bold block tracking-[0.2em] mt-1 pt-0.5">UX/UI ARCHITECT</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider">
            {[
              { id: 'hero', label: t('首页', 'Home') },
              { id: 'about', label: t('关于', 'About') },
              { id: 'experience', label: t('经历', 'Timeline') },
              { id: 'projects', label: t('案例', 'Works') },
              { id: 'contact', label: t('联络', 'Contact') }
            ].map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-${link.id}`}
                  onClick={() => scrollToSection(link.id)}
                  className="group relative py-1 uppercase text-[11px] transition-all font-medium flex flex-col items-center"
                >
                  <span className={`transition-colors duration-300 ${
                    isActive ? 'text-neutral-950 font-bold' : 'text-neutral-500 hover:text-black'
                  }`}>
                    {link.label}
                  </span>
                  {/* Custom Minimalist Indicator Dot */}
                  <span className={`absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-blue-600 transition-all duration-305 transform scale-50 ${
                    isActive ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-1'
                  }`} />
                </button>
              );
            })}
          </nav>

          {/* Controls: Language and Quick Contact Capsule */}
          <div className="flex items-center gap-4">
            {/* Lang Toggle Switch */}
            <button
              id="lang-toggle-btn"
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-300 bg-white/80 shadow-sm text-[10px] font-mono text-neutral-700 hover:text-neutral-950 hover:bg-white transition-all"
              title="切换语言 / Switch Language"
            >
              <Languages className="w-3 h-3 text-blue-600" />
              <span>{lang === 'zh' ? 'EN' : '中文'}</span>
            </button>

            {/* Quick Pitch Call to Action */}
            <button
              id="header-cta-btn"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center justify-center border border-neutral-900 hover:bg-neutral-900 hover:text-white text-neutral-900 rounded-full px-5 py-1.5 font-mono tracking-wider text-[11px] uppercase transition-all duration-300 active:scale-95"
            >
              {t('即刻畅聊', 'Contact')}
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO LANDING SECTION (首页) */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-white via-neutral-50/70 to-[#F0F1F5]"
      >

        {/* GIANT EDITORIAL OUTLINE TEXT RUNNING IN BACKGROUND */}
        <div className="absolute left-[3%] right-[3%] bottom-[12%] text-[13vw] font-display font-black tracking-tighter text-black/[0.015] select-none pointer-events-none uppercase leading-none text-center select-none">
          PORTFOLIO ARCHIVES
        </div>



        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 relative">
          
          {/* Main Work Collection Cover Center-Piece layout derived from image 1 */}
          <div className="text-center space-y-4 mb-8 pt-10 sm:pt-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-[10px] tracking-[0.3em] font-mono text-neutral-500 font-bold uppercase mx-auto">
              <BlurText
                text="2025 WORK COLLECTION"
                delay={40}
                animateBy="words"
                direction="bottom"
                className="justify-center mx-auto"
              />
            </div>
            
            <div className="flex justify-center">
              <BlurText
                text="Portfolio"
                delay={50}
                animateBy="letters"
                direction="top"
                className="text-6xl sm:text-7xl lg:text-8xl font-sans tracking-tighter text-neutral-900 font-black leading-none uppercase justify-center mx-auto"
              />
            </div>
            
            <div className="flex justify-center">
              <BlurText
                text={t('2025-2026年度 个人设计作品集', '2025-2026 PARTIAL WORKS COLLECTION')}
                delay={35}
                animateBy="letters"
                direction="bottom"
                className="text-xs sm:text-sm font-mono tracking-[0.15em] text-neutral-500 font-bold uppercase justify-center mx-auto"
              />
            </div>
          </div>

          <div className="flex justify-center items-center py-16 sm:py-24 overflow-visible">
            
            {/* Interactive 3D Folder Stack mockup on the center representing page 1 styling (scaled up beautifully) */}
            <div className="w-full flex justify-center items-center overflow-visible">
              <div className="relative w-full max-w-md h-[260px] sm:h-[300px] flex items-center justify-center select-none group/stack scale-115 sm:scale-135 md:scale-140 transition-all duration-500 origin-center">
                
                {/* 1. Left Orange-Red Folder (representing older project foundation) */}
                <div 
                  className="absolute w-[160px] h-[115px] sm:w-[200px] sm:h-[145px] rounded-2xl bg-gradient-to-tr from-orange-500 to-red-500 shadow-md border border-orange-400/20 flex flex-col justify-between p-3.5 text-white transition-all duration-500 ease-out origin-bottom transform translate-x-[-100px] translate-y-[20px] rotate-[-12deg] group-hover/stack:translate-x-[-130px] group-hover/stack:rotate-[-16deg] group-hover/stack:scale-105"
                  title="铁甲二手机项目 / UX"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono tracking-widest font-bold bg-white/20 px-1.5 py-0.5 rounded">2024</span>
                    <div className="w-3 h-3 rounded-full border border-white/30" />
                  </div>
                  <div className="text-left">
                    <div className="text-[9px] font-mono opacity-70">CASE STUDY</div>
                    <div className="font-sans text-[11px] font-extrabold tracking-tight opacity-90 truncate">
                      {t('铁甲二手机 / UX', 'Tiejia UX Optimizer')}
                    </div>
                  </div>
                </div>

                {/* 2. Left Yellow Folder (representing utility projects) */}
                <div 
                  className="absolute w-[160px] h-[115px] sm:w-[200px] sm:h-[145px] rounded-2xl bg-gradient-to-tr from-yellow-400 to-amber-500 shadow-md border border-yellow-300/20 flex flex-col justify-between p-3.5 text-neutral-900 transition-all duration-500 ease-out origin-bottom transform translate-x-[-50px] translate-y-[10px] rotate-[-6deg] group-hover/stack:translate-x-[-70px] group-hover/stack:rotate-[-9deg] group-hover/stack:scale-105"
                  title="鲁大师系列桌面形态 / UI"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono tracking-widest font-black bg-black/10 px-1.5 py-0.5 rounded">2025</span>
                    <div className="w-3 h-3 rounded-full border border-black/20" />
                  </div>
                  <div className="text-left">
                    <div className="text-[9px] font-mono opacity-70">EFFICIENCY TOOLS</div>
                    <div className="font-sans text-[11px] font-extrabold tracking-tight opacity-90 truncate">
                      {t('鲁大师工具 / UI', 'Ludashi UI Suite')}
                    </div>
                  </div>
                </div>

                {/* 3. Right Warm Gray Folder (Back layer) */}
                <div 
                  className="absolute w-[165px] h-[120px] sm:w-[205px] sm:h-[150px] rounded-2xl bg-gradient-to-tr from-neutral-300 to-neutral-400 shadow-sm border border-neutral-200/30 flex flex-col justify-between p-3.5 text-neutral-800 transition-all duration-500 ease-out origin-bottom transform translate-x-[70px] translate-y-[8px] rotate-[4deg] group-hover/stack:translate-x-[90px] group-hover/stack:rotate-[6deg]"
                >
                  <div className="flex justify-between items-start opacity-70">
                    <span className="text-[9px] font-mono tracking-widest font-bold bg-black/10 px-1.5 py-0.5 rounded">2025</span>
                    <div className="w-3 h-3 rounded-full border border-black/20" />
                  </div>
                  <div className="text-left font-sans text-[11px] font-extrabold tracking-tight opacity-75">
                    爱奇艺换肤 / SKIN
                  </div>
                </div>

                {/* 4. Right Cyan Folder (Front intermediate layer) */}
                <div 
                  className="absolute w-[160px] h-[115px] sm:w-[200px] sm:h-[145px] rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-500 shadow-md border border-sky-300/20 flex flex-col justify-between p-3.5 text-white transition-all duration-500 ease-out origin-bottom transform translate-x-[100px] translate-y-[15px] rotate-[10deg] group-hover/stack:translate-x-[130px] group-hover/stack:rotate-[14deg] group-hover/stack:scale-105"
                  title="腾讯 SSV 及探元小程序"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono tracking-widest font-bold bg-white/20 px-1.5 py-0.5 rounded">2025</span>
                    <div className="w-3 h-3 rounded-full border border-white/30" />
                  </div>
                  <div className="text-left">
                    <div className="text-[9px] font-mono opacity-70">MOBILE MINIAPP</div>
                    <div className="font-sans text-[11px] font-extrabold tracking-tight opacity-90 truncate">
                      {t('腾讯 SSV & 探元', 'Tencent SSV & Miniapp')}
                    </div>
                  </div>
                </div>

                {/* 5. Central Primary Active Folder with user specified interactive 3D animation */}
                <div 
                  className={`folder overflow-visible select-none ${isFolderOpen ? 'open folder--click' : ''}`}
                  onClick={() => setIsFolderOpen(!isFolderOpen)}
                  style={{ zIndex: 18 }}
                  title={t("点击或悬停开启文件夹动效", "Click or hover to toggle folder open")}
                >
                  <div className="folder__back">
                    {/* Paper 1: AIGC (Left Card when open) */}
                    <div className="paper flex flex-col items-center justify-center p-4 text-center bg-white select-none overflow-hidden text-neutral-850 shadow-sm relative">
                      <span className="absolute top-1.5 left-2 text-[6px] sm:text-[7.5px] font-mono text-neutral-400 font-bold uppercase tracking-wider">no.3</span>
                      <h4 className="font-sans font-black text-[13px] sm:text-[15px] tracking-wide text-neutral-800">
                        AIGC
                      </h4>
                    </div>

                    {/* Paper 2: 运营活动 (Right Card when open) */}
                    <div className="paper flex flex-col items-center justify-center p-4 text-center bg-white select-none overflow-hidden text-neutral-850 shadow-sm relative">
                      <span className="absolute top-1.5 left-2 text-[6px] sm:text-[7.5px] font-mono text-neutral-400 font-bold uppercase tracking-wider">no.2</span>
                      <h4 className="font-sans font-black text-[12px] sm:text-[14px] tracking-wide text-neutral-800">
                        {t('运营活动', 'Campaign')}
                      </h4>
                    </div>

                    {/* Paper 3: UI视觉 (Center Highlight Card) */}
                    <div className="paper flex flex-col items-center justify-center p-4 text-center bg-white select-none overflow-hidden text-neutral-900 border border-neutral-100 shadow-md relative">
                      <span className="absolute top-1.5 left-2 text-[6.5px] sm:text-[8px] font-mono text-indigo-600 font-extrabold uppercase tracking-wider">no.1</span>
                      <h4 className="font-sans font-black text-[15px] sm:text-[17.5px] tracking-tight text-neutral-900">
                        {t('UI视觉', 'UI Design')}
                      </h4>
                    </div>

                    {/* Unified Front Sleeve Flap */}
                    <div className="folder__front flex flex-col justify-between p-3.5 sm:p-4.5 text-white overflow-hidden pointer-events-none bg-gradient-to-tr from-indigo-600 via-blue-600 to-indigo-500 border border-indigo-500/20">
                      <div className="flex justify-between items-start">
                        <span className="text-[8px] sm:text-[9.5px] font-mono tracking-widest font-black bg-white/20 px-1.5 py-0.5 rounded leading-none">2025</span>
                        <div className="w-3.5 h-3.5 rounded-full border border-white/20 flex items-center justify-center">
                          <div className="w-1 h-1 rounded-full bg-white animate-ping" />
                        </div>
                      </div>
                      
                      <div className="text-left font-sans leading-tight mt-auto">
                        <span className="text-[7px] sm:text-[8px] font-mono tracking-wider text-indigo-200 uppercase font-mono font-bold block">{t('厦门两万里 实习', '2025 Intern Work')}</span>
                        <span className="text-[11px] sm:text-[13px] font-black tracking-wide text-white block mt-0.5 sm:mt-1 font-sans">
                          Light AI 画布
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>


        </div>
      </section>

      {/* 2. ABOUT ME SECTION (个人介绍) */}
      <section id="about" className="py-24 border-t border-black/[0.12] bg-[#EBEBEF] relative z-10 overflow-hidden">
        {/* Subtle background graph paper effect to emulate a designer's desk blueprint */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          {/* Section Section Header */}
          <div className="mb-16 md:mb-24 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
              <span className="text-[15px] sm:text-lg md:text-2xl font-sans tracking-widest text-blue-600 font-extrabold uppercase">
                01 ∙ 个人介绍 / ABOUT THE CRAFTSMAN
              </span>
              <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
            </div>
            <div className="w-16 h-[3px] bg-gradient-to-r from-transparent via-blue-600 to-transparent mx-auto mt-4 rounded-full" />
          </div>

          {/* MAIN TACTILE COLLAGE ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-10">
            
            {/* Lanyard Holder & ID Badge Card (Left col-span-4) - Styled like an authentic premium corporate Staff ID pass */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col items-center relative py-6 pt-16 select-none">
              
              {/* ID Badge Plastic Cardholder Wrapper */}
              <div id="portrait-photo-card" className="relative w-full max-w-[340px] bg-gradient-to-b from-[#f3f4f6] to-[#e4e4e7] rounded-[26px] p-3 pt-6 pb-4.5 shadow-[0_22px_50px_rgba(0,0,0,0.18)] border border-neutral-300/80 hover:shadow-[0_28px_60px_rgba(0,0,0,0.22)] transition-all duration-500 overflow-visible group/portrait mt-4 transform hover:scale-[1.015] hover:rotate-0 rotate-1 ring-8 ring-white/40">
                
                {/* Authentic 3D Lanyard Woven Ribbon Strap (extends up to frame top) */}
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[14px] h-[100px] bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-t-xs shadow-[inset_-1px_0_3px_rgba(0,0,0,0.2)] z-[5]">
                  {/* Subtle weaving texture overlay */}
                  <div className="w-full h-full bg-[linear-gradient(45deg,rgba(255,255,255,0.07)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.07)_50%,rgba(255,255,255,0.07)_75%,transparent_75%,transparent)] bg-[size:3px_3px]" />
                </div>
                
                {/* Heavy Duty Metal Spring Trigger Snap Hook / Lobster Clasp */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-7 h-11 flex flex-col items-center z-[12] select-none pointer-events-none">
                  {/* Metal Lobster claw rotating swivelling loop body */}
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-zinc-300 via-zinc-200 to-zinc-400 border border-zinc-400/80 shadow-xs flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-500 shadow-inner" />
                  </div>
                  {/* Chrome Snap Hook clasp tong passing through slot card */}
                  <div className="w-1.5 h-7 bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-500 shadow-md transform translate-y-[-2px] rounded-sm relative">
                    {/* Metal safety clasp tongue */}
                    <div className="absolute right-[-2.5px] top-1.5 w-1.5 h-3.5 bg-zinc-400 rounded-full border border-zinc-500 rotate-12" />
                  </div>
                </div>

                {/* Oval Badge Punch Slot Window on Plastic pouch */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-9 h-2.5 bg-zinc-700/80 rounded-full border border-white/20 shadow-inner flex items-center justify-center z-10 scale-y-90" />

                {/* Inner Staff Card Face */}
                <div className="relative w-full bg-white rounded-2xl p-4 shadow-sm border border-neutral-200 flex flex-col justify-between min-h-[360px]">
                  
                  {/* Photo container with security badge hologram overlay */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-neutral-100 border-2 border-white shadow-md ring-4 ring-neutral-100/30">
                    <img
                      id="portrait-img"
                      src="/src/assets/images/user_portrait_1782122413698_1782123197052.jpg"
                      alt={PERSONAL_INFO.engName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-all duration-700 ease-in-out scale-100 group-hover/portrait:scale-[1.04]"
                    />
                    
                    {/* Holographic Security Overlay Seal */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/0 via-violet-500/5 to-white/0 pointer-events-none" />
                    <div className="absolute bottom-2.5 right-2.5 w-12 h-12 bg-blue-600/10 border border-blue-600/20 rounded-full flex items-center justify-center pointer-events-none select-none backdrop-blur-xs select-none">
                      <span className="text-[5.5px] font-mono text-blue-600/80 tracking-widest font-extrabold uppercase rotate-12 text-center leading-none">
                        ZRD<br/>VERIFIED
                      </span>
                    </div>
                  </div>

                  {/* Scannable Corporate Barcode Visual detail */}
                  <div className="flex flex-col items-center justify-center select-none pt-4 border-t border-dashed border-neutral-200 mt-4">
                    <div className="flex items-stretch h-6.5 gap-[1.5px] opacity-80">
                      <div className="w-[1px] bg-black" /><div className="w-[2px] bg-black" /><div className="w-[1px] bg-black" /><div className="w-[1px] bg-neutral-100" />
                      <div className="w-[3px] bg-black" /><div className="w-[1px] bg-black" /><div className="w-[2px] bg-black" /><div className="w-[1px] bg-neutral-100" />
                      <div className="w-[1.5px] bg-black" /><div className="w-[4px] bg-black" /><div className="w-[1.5px] bg-black" /><div className="w-[2px] bg-neutral-100" />
                      <div className="w-[2px] bg-black" /><div className="w-[1px] bg-black" /><div className="w-[3px] bg-black" />
                    </div>
                    <span className="text-[6.5px] font-mono font-bold text-neutral-400 tracking-[0.2em] mt-2 uppercase leading-none">
                      ACCESS PERMISSION SECURE
                    </span>
                  </div>

                </div>

              </div>
            </div>

            {/* Ring Spiral Notebook (Right col-span-8) */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col relative py-2">
              
              {/* Notebook Paper Body Card */}
              <div className="relative w-full bg-white rounded-[24px] border border-neutral-300/80 shadow-[0_15px_45px_rgba(0,0,0,0.11)] hover:shadow-[0_20px_55px_rgba(0,0,0,0.15)] transition-all duration-500 p-6 md:p-8 flex flex-col justify-between overflow-visible h-full min-h-[460px] transform -rotate-0.5">
                
                {/* Cute Spiral Binding rings on the Left margin representing real book */}
                <div className="absolute -left-3.5 top-8 bottom-8 flex flex-col justify-between h-[85%] z-25 pointer-events-none w-7 select-none">
                  {Array.from({ length: 9 }).map((_, idx) => (
                    <div key={idx} className="relative h-6 w-7 flex items-center justify-between">
                      {/* Realistic black binding hole */}
                      <div className="w-2.5 h-2.5 rounded-full bg-neutral-300/85 shadow-inner border border-black/10" />
                      {/* Realistic metal ring overlapping paper */}
                      <div className="absolute left-1/2 -translate-x-1/2 w-6 h-5 rounded-full border-2 border-neutral-400 bg-gradient-to-r from-neutral-200 to-zinc-400 shadow-md" />
                      <div className="w-2.5 h-2.5 rounded-full bg-neutral-300/85 shadow-inner border border-black/10" />
                    </div>
                  ))}
                </div>

                {/* TOP HEADER INDEX LABEL TAB - Blue Tag sticking out of the notebook */}
                <div className="absolute -top-5 left-10 md:left-14 bg-blue-600 text-white rounded-t-xl px-6 py-1.5 shadow-sm border-t border-x border-blue-500 font-sans font-black text-xs md:text-sm uppercase tracking-[0.2em] select-none">
                  about me
                </div>



                {/* Notebook Page Content */}
                <div className="pl-6 md:pl-10 space-y-6 text-left select-text relative">
                  
                  {/* Hello Name signature header */}
                  <div className="space-y-1.5 border-b border-black/[0.08] pb-4">
                    <div className="inline-flex items-center gap-1.5 bg-neutral-100 px-2.5 py-0.5 rounded-md border border-neutral-200 text-neutral-500 text-[9px] font-mono font-bold select-none uppercase tracking-widest">
                      <span>Hello Name is 👤</span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="text-3xl md:text-4xl font-sans font-black tracking-tight text-neutral-950">
                        {PERSONAL_INFO.name}
                      </h3>
                      <span className="text-base font-sans font-extrabold text-neutral-500 font-mono tracking-wider">
                        ({PERSONAL_INFO.engName})
                      </span>
                    </div>
                    <p className="text-[11px] font-mono tracking-widest text-blue-600 font-black uppercase mt-1">
                      {PERSONAL_INFO.role}
                    </p>
                  </div>

                  {/* Slogan details */}
                  <div className="space-y-4 pt-6 md:pt-10">
                    <p className="text-sm md:text-base font-sans font-extrabold text-neutral-900 leading-snug border-l-2 border-orange-500 pl-3">
                      {t(PERSONAL_INFO.tagline, PERSONAL_INFO.engTagline)}
                    </p>
                    {/* Soft lined text block representing printed lines */}
                    <div className="relative bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:100%_28px] pt-2 pb-2">
                      <p className="text-xs md:text-[13px] text-neutral-600 leading-7 font-sans font-medium text-justify">
                        {t(PERSONAL_INFO.bio, PERSONAL_INFO.engBio)}
                      </p>
                    </div>
                  </div>

                  {/* High level Metrics badge box */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 md:pt-14">
                    {PERSONAL_INFO.stats.map((stat, idx) => (
                      <div 
                        key={idx}
                        className="bg-neutral-50 hover:bg-neutral-100/80 px-3 py-6 md:py-8 min-h-[110px] md:min-h-[135px] rounded-xl border border-black/[0.04] transition-all duration-300 relative group/metric text-center flex flex-col justify-start items-center"
                      >
                        <span className="text-2xl md:text-3xl font-display font-black text-neutral-950 block tracking-tight leading-none mb-3 group-hover/metric:text-blue-600 duration-350">
                          {stat.value}
                        </span>
                        <div className="flex items-start justify-center">
                          <span className="text-[10px] text-neutral-500 font-sans font-bold block leading-normal px-1">
                            {t(stat.label, stat.engLabel)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Bottom decorative footer of the notebook */}
                <div className="pl-6 md:pl-10 pt-4 mt-4 border-t border-black/[0.05] flex items-center justify-between text-neutral-400 font-mono text-[9px] select-none tracking-widest">
                  <span>© RUIDA OFFICE BLUEPRINT</span>
                </div>

              </div>
            </div>

          </div>

          {/* DELIBERATE DIAGONAL DECORATIVE DESIGNER TAPE (Horizontal running tape from reference) */}
          <div className="w-full relative py-2 overflow-visible select-none z-10 my-8">
            <div className="relative w-[105%] -left-2 bg-neutral-950 text-white rounded-sm py-3 flex items-center -rotate-1.5 shadow-[0_10px_25px_rgba(0,0,0,0.2)] border-y border-white/10 select-none overflow-hidden">
              <div className="animate-marquee flex items-center whitespace-nowrap">
                {/* First Set */}
                <div className="flex items-center gap-6 sm:gap-14 text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.25em] uppercase pr-6 sm:pr-14">
                  <span>GUI ARCHITECT</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>UX/UI DESIGNER</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>AIGC PROMPTER WORKFLOWS</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>MOTION PROTOTYPING</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>SYSTEM ARCHITECTURE</span>
                  <span className="text-blue-500 text-sm">✦</span>
                </div>
                {/* Second Set (Identical for seamless looping) */}
                <div className="flex items-center gap-6 sm:gap-14 text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.25em] uppercase pr-6 sm:pr-14">
                  <span>GUI ARCHITECT</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>UX/UI DESIGNER</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>AIGC PROMPTER WORKFLOWS</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>MOTION PROTOTYPING</span>
                  <span className="text-blue-500 text-sm">✦</span>
                  <span>SYSTEM ARCHITECTURE</span>
                  <span className="text-blue-500 text-sm">✦</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WORK / PROJECT EXPERIENCE SECTION (工作经历/项目经历) */}
      <section id="experience" className="py-24 border-t border-black/[0.08] bg-[#EAEAEF] relative overflow-hidden">
        {/* Giant back drop typography */}
        <div className="absolute top-[12%] right-[2%] text-[9vw] font-display font-black tracking-tighter text-black/[0.02] select-none pointer-events-none uppercase leading-none">
          TIMELINE ✦ FOOTPRINTS
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3">
              <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
              <span className="text-[15px] sm:text-lg md:text-2xl font-sans tracking-widest text-blue-600 font-extrabold uppercase">
                02 ∙ 工作经历与核心足迹 / CAREER JOURNEY
              </span>
              <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
            </div>
            <div className="w-16 h-[3px] bg-gradient-to-r from-transparent via-blue-600 to-transparent mx-auto mt-4 rounded-full" />
          </div>

          {/* Connected timeline container */}
          <ExperienceTimeline />
        </div>
      </section>

      {/* 4. PROJECTS SHOWCASE SECTION (项目展示) */}
      <section id="projects" className="py-24 border-t border-black/[0.08] bg-[#F0F1F5] relative overflow-hidden">
        {/* Giant premium magazine-style backdrop head */}
        <div className="absolute top-[8%] left-[2%] text-[10vw] font-display font-black tracking-tighter text-black/[0.035] select-none pointer-events-none uppercase leading-none">
          PORTFOLIO ✦
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 text-left">
            <div className="w-full">
              <div className="flex items-center gap-3 mb-2 pb-3 border-b border-blue-600/15">
                <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
                <span className="text-[15px] sm:text-lg md:text-2xl font-sans tracking-widest text-blue-600 font-extrabold uppercase pl-1">
                  03 ∙ {t('部分项目 / CASE SHOWCASE', 'SELECTED PROJECTS / CASE SHOWCASE')}
                </span>
                <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
              </div>
            </div>


          </div>

          {/* Dynamic Projects Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={idx}
                lang={lang}
                onSelect={(p: Project) => setSelectedProject(p)} 
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 bg-white border border-black/[0.06] rounded-2xl">
              <p className="text-xs font-mono text-neutral-500">{t('暂无匹配项目的案例归档。', 'No case archives mapped to this folder.')}</p>
            </div>
          )}
        </div>
      </section>

      {/* 5. CONTACT SECTION (联系方式) */}
      <section id="contact" className="py-24 border-t border-black/[0.08] bg-[#EAEAEF]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3">
              <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
              <span className="text-[15px] sm:text-lg md:text-xl font-sans tracking-widest text-blue-600 font-extrabold uppercase">
                04 ∙ 期待你的联系 / PARTNERSHIP DIRECTORY
              </span>
              <span className="text-blue-600 text-base md:text-xl animate-pulse">✦</span>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* PORTFOLIO ACCENT FOOTER */}
      <footer id="portfolio-footer" className="bg-[#EAEAEF] border-t border-black/[0.08] py-10 text-xs font-mono text-neutral-600">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <span className="font-bold text-neutral-800">RUIDA ZHAO / 赵睿达</span>
            <span>© 2026 UI/UX PORTFOLIO ARCHIVES</span>
          </div>

          {/* Pure decorative system metric logs */}
          <div className="flex items-center gap-3 text-[10px] text-neutral-500">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-600 rounded-full animate-pulse" />
              SYSTEM SECURE
            </span>
            <span>|</span>
            <span>XIAMEN, CN</span>
            <span>|</span>
            <span>LATENCY &lt;10ms</span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
              title="Github"
            >
              <Github className="w-4 h-4" />
            </a>
            <span className="text-neutral-450">/</span>
            <span className="text-neutral-500 hover:text-neutral-850 cursor-pointer">Dribbble</span>
            <span className="text-neutral-450">/</span>
            <span className="text-neutral-500 hover:text-neutral-850 cursor-pointer">Behance</span>
          </div>

        </div>
      </footer>

      {/* INTERACTIVE OVERLAY MODALS */}

      {/* 1. PROJECT DETAIL MODAL */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

    </div>
  );
}
