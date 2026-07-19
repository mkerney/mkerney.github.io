import { lazy } from 'react';
import type { ProjectRoutesModule } from '@/types/project';

const SchoolsHome = lazy(() =>
  import('./pages/SchoolsHome').then((module) => ({ default: module.SchoolsHome })),
);
const SchoolsDirectory = lazy(() =>
  import('./pages/SchoolsDirectory').then((module) => ({ default: module.SchoolsDirectory })),
);

export const navLinks = [
  { label: 'Overview', to: '/schools' },
  { label: 'Directory', to: '/schools/directory' },
];

export const routes: ProjectRoutesModule['routes'] = [
  { index: true, element: <SchoolsHome /> },
  { path: 'directory', element: <SchoolsDirectory /> },
];

export default { routes, navLinks };
