import type { ProjectConfig } from '@/types/project';
import { Package } from 'lucide-react';
import screenshot from './assets/screenshot.svg';

export const projectConfig: ProjectConfig = {
  id: 'inventory',
  title: 'Inventory',
  description: 'Track stock levels, warehouse locations, and replenishment orders.',
  route: '/inventory',
  icon: Package,
  image: screenshot,
  tags: ['inventory', 'warehouse', 'operations'],
  technologies: ['React', 'TypeScript', 'Tailwind CSS'],
  featured: false,
  lastUpdated: '2026-06-28',
  loadRoutes: () => import('./routes'),
};
