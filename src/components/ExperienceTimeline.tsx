/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { EXPERIENCES } from '../data';
import { Briefcase, Calendar, MapPin, CheckSquare } from 'lucide-react';

function PushPin({ color }: { color: 'orange' | 'blue' | 'purple' }) {
  const colorMap = {
    orange: {
      shadow: 'shadow-[0_8px_16px_rgba(249,115,22,0.45)]',
      bgGlow: 'bg-orange-500/20',
      pinHead: 'bg-gradient-to-br from-orange-400 via-orange-500 to-orange-700',
      base: 'bg-orange-600/80 border-orange-500/30',
    },
    blue: {
      shadow: 'shadow-[0_8px_16px_rgba(37,99,235,0.45)]',
      bgGlow: 'bg-blue-500/20',
      pinHead: 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700',
      base: 'bg-blue-600/80 border-blue-500/30',
    },
    purple: {
      shadow: 'shadow-[0_8px_16px_rgba(147,51,234,0.45)]',
      bgGlow: 'bg-purple-500/20',
      pinHead: 'bg-gradient-to-br from-purple-400 via-purple-500 to-purple-700',
      base: 'bg-purple-600/80 border-purple-500/30',
    },
  };

  const c = colorMap[color];

  return (
    <div className="absolute -top-7.5 left-1/2 -translate-x-1/2 w-12 h-12 z-[25] select-none pointer-events-none">
      {/* 1. Translucent Soft Color Glow / Shadow on the paper below the pin (adds premium depth) */}
      <div className={`absolute top-5 left-5 w-7 h-5 rounded-full ${c.bgGlow} blur-[6px] transform rotate-12`} />
      
      {/* 2. Deep Ambient Black Cast Shadow (simulating high pinning angle elevation) */}
      <div className="absolute top-5 left-7 w-4 h-4 rounded-full bg-black/20 blur-[2.5px] transform translate-x-1 translate-y-2 select-none" />

      {/* 3. Steel Pin Needle piercing down into the card */}
      <div className="absolute top-6 left-[22px] w-[2.5px] h-4 bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 shadow-sm" />
      <div className="absolute top-[37px] left-[21.5px] w-1.5 h-[3px] rounded-full bg-black/40 blur-[0.5px] scale-y-50" />

      {/* 4. Glossy Lacquered 3D Pin Head Body */}
      <div className="absolute top-1.5 left-2 w-7 h-7 flex items-center justify-center">
        {/* Outer translucent glossy shell */}
        <div className={`w-6 h-6 rounded-full ${c.pinHead} ${c.shadow} relative border border-white/30 flex items-center justify-center`}>
          {/* Inner highlights emphasizing a sphere/button cap structure */}
          <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white/20 blur-[0.3px]" />
          <div className="absolute top-1 left-2 w-1.5 h-1 rounded-full bg-white/50" />
          
          {/* Internal button socket design element (just like real vintage pushpins) */}
          <div className={`w-3.5 h-3.5 rounded-full ${c.base} border flex items-center justify-center`}>
            <div className="w-1.5 h-1.5 rounded-full bg-white/40 blur-[0.5px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceTimeline() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Statically assign card visuals to exactly match the look of 01, 02, 03 in the reference image
  const cardStyles = [
    {
      num: '01',
      pinColor: 'orange' as const,
      numColor: 'text-orange-500',
      badgeBg: 'bg-orange-50 text-orange-600 border-orange-100',
      innerBg: 'bg-gradient-to-b from-orange-50/20 to-transparent',
      borderColor: 'group-hover:border-orange-400',
      bulletColor: 'text-orange-500',
      rotation: 'rotate-[-1deg] hover:rotate-0 hover:scale-[1.01]',
    },
    {
      num: '02',
      pinColor: 'blue' as const,
      numColor: 'text-blue-500',
      badgeBg: 'bg-blue-50 text-blue-600 border-blue-100',
      innerBg: 'bg-gradient-to-b from-blue-50/20 to-transparent',
      borderColor: 'group-hover:border-blue-400',
      bulletColor: 'text-blue-500',
      rotation: 'rotate-[1.5deg] hover:rotate-0 hover:scale-[1.01]',
    },
    {
      num: '03',
      pinColor: 'purple' as const,
      numColor: 'text-purple-500',
      badgeBg: 'bg-purple-50 text-purple-600 border-purple-100',
      innerBg: 'bg-gradient-to-b from-purple-50/20 to-transparent',
      borderColor: 'group-hover:border-purple-400',
      bulletColor: 'text-purple-500',
      rotation: 'rotate-[-1.5deg] hover:rotate-0 hover:scale-[1.01]',
    },
  ];

  return (
    <div id="experience-timeline" className="relative py-4 px-2 md:px-0">
      
      {/* Background notebook paper ruled-lines visual filter */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply"
           style={{
             backgroundImage: 'linear-gradient(to bottom, #d1d5db 1px, transparent 1px)',
             backgroundSize: '100% 32px',
           }}
      />

      {/* Curved connecting dashes representing the timeline chain of cards (01 -> 02 -> 03) */}
      <div className="absolute inset-0 z-0 hidden md:block opacity-60 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1000 600" fill="none" preserveAspectRatio="none">
          <path 
            d="M 280 90 C 450 120, 520 180, 680 270 C 520 400, 480 360, 280 480" 
            stroke="#cbd5e1" 
            strokeWidth="2" 
            strokeDasharray="8 8" 
            strokeLinecap="round" 
          />
        </svg>
      </div>

      <div className="relative z-10 space-y-10 md:space-y-14">
        {EXPERIENCES.map((exp, index) => {
          const isEven = index % 2 === 0;
          const isHovered = hoveredId === exp.id;
          const style = cardStyles[index % cardStyles.length];

          return (
            <div
              key={exp.id}
              id={`experience-item-${exp.id}`}
              onMouseEnter={() => setHoveredId(exp.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative flex flex-col md:flex-row items-stretch justify-start md:justify-between w-full group transition-all duration-300"
            >
              {/* Card Container aligned left/right alternating */}
              <div 
                className={`w-full md:w-[46.5%] ${isEven ? 'md:order-1' : 'md:order-2'} relative`}
              >
                {/* 3D Push Pin tacked on the top of the card! */}
                <PushPin color={style.pinColor} />

                {/* Main Card with Notebook Paper styling */}
                <div
                  className={`relative p-6 sm:p-7 md:p-8 rounded-[22px] bg-white border border-neutral-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.035),0_1px_3px_rgba(0,0,0,0.015)] transform transition-all duration-500 ease-out ${style.rotation} ${style.borderColor} ${
                    isHovered 
                      ? 'shadow-[0_22px_45px_rgba(0,0,0,0.081)] border-neutral-300/80' 
                      : ''
                  }`}
                >
                  {/* Subtle watermarked gradient */}
                  <div className={`absolute inset-0 rounded-[22px] pointer-events-none ${style.innerBg}`} />

                  {/* Header metadata row */}
                  <div className="relative z-10 flex items-start justify-between gap-4 mb-4">
                    {/* Handwritten Script Display Outline Number */}
                    <div className="flex flex-col">
                      <span className={`font-mono text-3xl font-black tracking-tighter ${style.numColor} select-none leading-none opacity-90`}>
                        {style.num}
                      </span>
                      <span className="text-[8px] font-mono font-bold tracking-widest text-neutral-400 uppercase mt-1 leading-none">
                        INTERN EXPERIENCE
                      </span>
                    </div>

                    {/* Meta labels (Period & Location) */}
                    <div className="flex flex-col items-end gap-1.5 text-right">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[9px] font-mono tracking-wider font-extrabold bg-neutral-50 text-neutral-600 border border-neutral-100 rounded">
                        <Calendar className="w-2.5 h-2.5 text-neutral-400 shrink-0" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[8.5px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                        <MapPin className="w-2.5 h-2.5 text-neutral-400 shrink-0" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Main Company & Role Block */}
                  <div className="relative z-10 mb-4">
                    <h3 className="text-lg md:text-xl font-sans font-[900] text-neutral-900 tracking-tight leading-snug group-hover:text-neutral-950 transition-colors duration-300">
                      {exp.company}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-1 text-xs font-mono font-bold text-neutral-800 bg-neutral-50 border border-neutral-100 rounded-md shadow-2xs">
                      <Briefcase className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                      {exp.role}
                    </p>
                  </div>

                  {exp.description && (
                    <p className="relative z-10 text-[11.5px] sm:text-[12px] text-neutral-600 font-sans leading-relaxed text-justify mb-4 pb-4 border-b border-dashed border-neutral-200/60">
                      {exp.description}
                    </p>
                  )}

                  {/* Achievements Bullet List: Styled meticulously with handwriting/checklist guidelines */}
                  <ul className={`relative z-10 space-y-3 mb-6.5 text-left ${!exp.description ? 'border-t border-dashed border-neutral-100 pt-4.5' : ''}`}>
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start gap-2.5 text-[11.5px] sm:text-[12px] text-neutral-700 leading-relaxed font-sans">
                        <MapPin className={`w-3.5 h-3.5 mt-0.5 shrink-0 scale-75 rotate-45 text-neutral-300`} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive/Glossy Skill Tags container */}
                  <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-neutral-100">
                    {exp.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="px-2.5 py-1 text-[9px] font-mono tracking-wider font-extrabold text-neutral-500 bg-neutral-100/70 border border-neutral-200/40 rounded-full uppercase hover:bg-neutral-200/30 hover:text-neutral-700 transition-all cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Just a grid aligning helper block */}
              <div className={`w-full md:w-[46%] hidden md:block ${isEven ? 'md:order-2' : 'md:order-1'}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
