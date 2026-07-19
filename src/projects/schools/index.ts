import type { ProjectConfig } from '@/types/project';
import { GraduationCap } from 'lucide-react';
import screenshot from './assets/screenshot.svg';

export const projectConfig: ProjectConfig = {
  id: 'schools',
  title: 'Schools',
  description: 'Search and explore schools by region, type, ratings, and enrollment.',
  route: '/schools',
  icon: GraduationCap,
  image: screenshot,
  tags: ['education', 'directory', 'search'],
  technologies: ['React', 'TypeScript', 'Tailwind CSS'],
  featured: true,
  lastUpdated: '2026-07-12',
  loadRoutes: () => import('./routes'),
};
