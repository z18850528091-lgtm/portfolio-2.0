/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CaseStudySection {
  title: string;
  content: string;
}

export interface CaseStudy {
  overview: string;
  challenge: string;
  process: string;
  outcome: string;
  designSpecs?: {
    typography: string[];
    colors: { name: string; hex: string }[];
    grid: string;
  };
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'mobile' | 'web' | 'interactive' | 'design-system';
  tags: string[];
  description: string;
  image: string;
  year: string;
  role: string;
  metrics: string[];
  caseStudy: CaseStudy;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
  description?: string;
}

export interface BeyondItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  year: string;
  story: string;
}

export type ActiveSection = 'hero' | 'about' | 'projects' | 'experience' | 'beyond' | 'contact';
