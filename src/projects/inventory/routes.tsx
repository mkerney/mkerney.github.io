import { lazy } from 'react';
import type { ProjectRoutesModule } from '@/types/project';

const InventoryHome = lazy(() =>
  import('./pages/InventoryHome').then((module) => ({ default: module.InventoryHome })),
);

export const navLinks = [{ label: 'Overview', to: '/inventory' }];

export const routes: ProjectRoutesModule['routes'] = [
  { index: true, element: <InventoryHome /> },
];

export default { routes, navLinks };
