/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const imageModules = import.meta.glob('../assets/project-images/**/*', {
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
  return /\.(png|jpg|jpeg|webp)$/i.test(normalizeImageName(filePath));
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const projectIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const numberedFolder = projectIndex >= 0 ? String(projectIndex + 1).padStart(2, '0') : null;

  const projectImages = useMemo(() => {
    if (!numberedFolder) {
      return [project.image];
    }

    const folderPrefix = `../assets/project-images/${numberedFolder}/`;
    const matchedImages = Object.entries(imageModules)
      .filter(([key]) => key.startsWith(folderPrefix) && isValidProjectImage(key))
      .map(([key, url]) => ({ key, url }))
      .sort((a, b) => {
        const aValue = getImageSortValue(a.key);
        const bValue = getImageSortValue(b.key);
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return aValue - bValue;
        }
        return String(aValue).localeCompare(String(bValue));
      })
      .map((item) => item.url);

    return matchedImages.length > 0 ? matchedImages : [project.image];
  }, [numberedFolder, project.image]);

  // Prevent background scrolling while modal is active
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      id="project-detail-modal"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md overflow-y-auto cursor-zoom-out animate-fade-in flex flex-col items-center"
    >
      <div className="w-full max-w-5xl px-4 py-8 sm:py-12 md:py-16 flex flex-col items-center justify-start gap-8">
        {projectImages.map((src, index) => (
          <img
            key={`${project.id}-${index}`}
            src={src}
            alt={`${project.title} ${index + 1}`}
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain rounded-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] select-none pointer-events-auto"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          />
        ))}
      </div>
    </div>
  );
}
