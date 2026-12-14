import { lazy } from 'react';
import type { ProjectRoutesModule } from '@/types/project';

const DashboardHome = lazy(() =>
  import('./pages/DashboardHome').then((module) => ({ default: module.DashboardHome })),
);

export const navLinks = [{ label: 'Overview', to: '/dashboard' }];

export const routes: ProjectRoutesModule['routes'] = [
  { index: true, element: <DashboardHome /> },
];

export default { routes, navLinks };
