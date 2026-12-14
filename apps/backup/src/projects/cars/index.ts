import type { ProjectConfig } from '@/types/project';
import { Car } from 'lucide-react';
import screenshot from './assets/screenshot.svg';

export const projectConfig: ProjectConfig = {
  id: 'cars',
  title: 'Cars',
  description: 'Browse and compare vehicles with filters, ratings, and detailed specs.',
  route: '/cars',
  icon: Car,
  image: screenshot,
  tags: ['automotive', 'catalog', 'comparison'],
  technologies: ['React', 'TypeScript', 'Tailwind CSS'],
  featured: true,
  lastUpdated: '2026-07-05',
  loadRoutes: () => import('./routes'),
};
