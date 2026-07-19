import { createBrowserRouter, Navigate, Outlet, ScrollRestoration, type RouteObject } from 'react-router-dom';
import { projects } from '@/projects/registry';
import { MainLayout } from '@/shared/layouts/MainLayout';
import { Home } from '@/pages/Home';
import { NotFound } from '@/pages/NotFound';

function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

const projectRouteEntries: RouteObject[] = projects.map((project) => ({
  path: project.route.replace(/^\//, ''),
  lazy: async () => {
    const [{ routes, navLinks }, { ProjectLayout }] = await Promise.all([
      project.loadRoutes(),
      import('@/shared/layouts/ProjectLayout'),
    ]);

    return {
      Component: () => <ProjectLayout project={project} navLinks={navLinks} />,
      children: routes,
    };
  },
} as RouteObject));

export const router = createBrowserRouter([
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
]);
