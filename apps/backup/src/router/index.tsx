import {
  createBrowserRouter,
  Navigate,
  Outlet,
  ScrollRestoration,
  type RouteObject,
} from 'react-router-dom';
import { projects } from '@/projects/registry';
import { MainLayout } from '@/shared/layouts/MainLayout';
import { ProjectLayout } from '@/shared/layouts/ProjectLayout';
import { Home } from '@/pages/Home';
import { NotFound } from '@/pages/NotFound';
import type { ProjectRoutesModule } from '@/types/project';

function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

// Project route modules are loaded up front: React Router cannot take `children`
// from a lazy route. The pages inside each module stay code-split through React.lazy.
const routeModules = import.meta.glob<ProjectRoutesModule>('../projects/*/routes.tsx', {
  eager: true,
});

const projectRouteEntries: RouteObject[] = projects.map((project) => {
  const key = Object.keys(routeModules).find((path) =>
    path.endsWith(`/projects/${project.id}/routes.tsx`),
  );
  const module = key ? routeModules[key] : undefined;

  return {
    path: project.route.replace(/^\//, ''),
    element: <ProjectLayout project={project} navLinks={module?.navLinks} />,
    children: module?.routes ?? [],
  };
});

// This app is served from /backup/, so every route needs that prefix.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export const router = createBrowserRouter(
  [
    {
      element: <RootLayout />,
      children: [
        {
          path: '/',
          element: <MainLayout />,
          children: [
            { index: true, element: <Home /> },
            ...projectRouteEntries,
            { path: '404', element: <NotFound /> },
            { path: '*', element: <Navigate to="/404" replace /> },
          ],
        },
      ],
    },
  ],
  { basename },
);
