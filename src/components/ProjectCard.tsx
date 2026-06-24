/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

const cardImageModules = import.meta.glob('../assets/project-images/**/*', {
  eager: true,
  as: 'url',
}) as Record<string, string>;

function normalizeImageName(filePath: string) {
  let name = filePath.split('/').pop() ?? filePath;
  while (/\.(png|jpg|jpeg|webp)\.(png|jpg|jpeg|webp)$/i.test(name)) {
    name = name.replace(/\.(png|jpg|jpeg|webp)\.(png|jpg|jpeg|webp)$/i, '.$2');
  }
  return name.toLowerCase();
}

function getImageSortValue(filePath: string) {
  const name = normalizeImageName(filePath);
  const match = name.match(/^(\d+)/);
  if (match) {
    return Number(match[1]);
  }
  return name;
}

function isValidProjectImage(filePath: string) {
  return /\.(png|jpg|jpeg|webp)$/i.test(filePath) || /\.(png|jpg|jpeg|webp)\.(png|jpg|jpeg|webp)$/i.test(filePath);
}

interface ProjectCardProps {
  key?: string | number;
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
  lang?: 'zh' | 'en';
}

export default function ProjectCard({ project, index, onSelect, lang = 'zh' }: ProjectCardProps) {
  const isZh = lang === 'zh';
  const projectFolder = String(index + 1).padStart(2, '0');
  const folderPrefix = `../assets/project-images/${projectFolder}/`;
  const folderImages = Object.entries(cardImageModules)
    .filter(([key]) => key.startsWith(folderPrefix) && isValidProjectImage(key))
    .sort((a, b) => {
      const aValue = getImageSortValue(a[0]);
      const bValue = getImageSortValue(b[0]);
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return aValue - bValue;
      }
      return String(aValue).localeCompare(String(bValue));
    })
    .map(([, url]) => url);
  const coverImage = folderImages.length > 0 ? folderImages[0] : project.image;

  const getProjectTitle = () => {
    if (project.id === 'tiejia-mobile') {
      return isZh ? '铁甲二手机移动端体验优化' : 'Tiejia Mobile UX Optimizer';
    }
    if (project.id === 'light-ai-canvas') {
      return isZh ? 'Light AI 画布与多端智能工具' : 'Light AI Canvas & Multi-Terminal Tools';
    }
    if (project.id === 'ludashi-suite') {
      return isZh ? '鲁大师实用效率桌面与工具体验' : 'Ludashi Utility Desktop & Tools';
    }
    if (project.id === 'tencent-tanyuan') {
      return isZh ? '其他项目' : 'Other Projects';
    }
    return project.title;
  };

  const getProjectTag = () => {
    if (project.id === 'tiejia-mobile') {
      return isZh ? '移动端' : 'Mobile';
    }
    if (project.id === 'light-ai-canvas') {
      return isZh ? 'web端' : 'Web';
    }
    if (project.id === 'ludashi-suite') {
      return isZh ? 'pc端' : 'PC';
    }
    return null;
  };

  return (
    <div
      id={`project-card-${project.id}`}
      onClick={() => onSelect(project)}
      className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white border border-black/[0.06] transition-all duration-500 hover:border-blue-500/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col h-full animate-fade-in"
    >
      {/* Immersive Image Canvas */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
        <img
          src={coverImage}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] filter brightness-95 group-hover:brightness-100"
        />
        {/* Hover overlay with standard action */}
        <div className="absolute inset-0 bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="bg-white/90 backdrop-blur-md rounded-full py-2 px-4 shadow-md flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <span className="text-xs font-mono font-bold text-neutral-800 tracking-wider">
              {isZh ? '查看详情' : 'VIEW DETAILS'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-blue-600 group-hover:rotate-45 transition-transform duration-300" />
          </div>
        </div>
      </div>

      {/* Title & Tag Area */}
      <div className="p-5 flex flex-col gap-2 border-t border-black/[0.03] bg-white text-left flex-1 justify-center">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base sm:text-lg font-sans font-bold text-neutral-900 group-hover:text-blue-600 transition-colors duration-300 leading-snug">
            {getProjectTitle()}
          </h3>
          {getProjectTag() && (
            <span className="shrink-0 text-[10px] font-mono tracking-wider text-blue-600 bg-blue-50 border border-blue-100/50 px-2.5 py-0.5 rounded-full font-bold uppercase">
              {getProjectTag()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
