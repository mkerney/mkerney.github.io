import { lazy } from 'react';
import type { ProjectRoutesModule } from '@/types/project';

const CarsHome = lazy(() =>
  import('./pages/CarsHome').then((module) => ({ default: module.CarsHome })),
);
const CarsCatalog = lazy(() =>
  import('./pages/CarsCatalog').then((module) => ({ default: module.CarsCatalog })),
);

export const navLinks = [
  { label: 'Overview', to: '/cars' },
  { label: 'Catalog', to: '/cars/catalog' },
];

export const routes: ProjectRoutesModule['routes'] = [
  { index: true, element: <CarsHome /> },
  { path: 'catalog', element: <CarsCatalog /> },
];

export default { routes, navLinks };
