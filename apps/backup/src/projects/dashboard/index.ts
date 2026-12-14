import type { ProjectConfig } from '@/types/project';
import { LayoutDashboard } from 'lucide-react';
import screenshot from './assets/screenshot.svg';

export const projectConfig: ProjectConfig = {
  id: 'dashboard',
  title: 'Dashboard',
  description: 'Monitor KPIs, visualize trends, and track business performance in real time.',
  route: '/dashboard',
  icon: LayoutDashboard,
  image: screenshot,
  tags: ['analytics', 'metrics', 'reporting'],
  technologies: ['React', 'TypeScript', 'Framer Motion'],
  featured: true,
  lastUpdated: '2026-07-18',
  loadRoutes: () => import('./routes'),
};
