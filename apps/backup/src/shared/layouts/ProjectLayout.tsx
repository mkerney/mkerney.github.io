import { Suspense, useEffect, useMemo } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import type { ProjectConfig } from '@/types/project';
import { Breadcrumbs } from '@/shared/components/Breadcrumbs';
import { Sidebar } from '@/shared/components/Sidebar';
import { Navbar, Footer } from '@/shared/components/Navbar';
import { CommandPalette, useCommandPalette } from '@/shared/components/CommandPalette';
import { ToastContainer } from '@/shared/components/Toast';
import { PageLoader } from '@/shared/components/LoadingSpinner';
import { SEOHead } from '@/shared/components/SEOHead';
import { ChevronLeft } from 'lucide-react';

interface ProjectLayoutProps {
  project: ProjectConfig;
  navLinks?: Array<{ label: string; to: string }>;
}

export function ProjectLayout({ project, navLinks }: ProjectLayoutProps) {
  const location = useLocation();
  const { open, openPalette, closePalette } = useCommandPalette();

  const links = useMemo(
    () =>
      navLinks ?? [
        { label: 'Overview', to: project.route },
        { label: 'About', to: `${project.route}/about` },
      ],
    [navLinks, project.route],
  );

  const breadcrumbItems = useMemo(() => {
    const segments = location.pathname.replace(project.route, '').split('/').filter(Boolean);
    return [
      { label: project.title, href: project.route },
      ...segments.map((segment, index) => ({
        label: segment.charAt(0).toUpperCase() + segment.slice(1),
        href:
          index === segments.length - 1
            ? undefined
            : `${project.route}/${segments.slice(0, index + 1).join('/')}`,
      })),
    ];
  }, [location.pathname, project.route, project.title]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <SEOHead
        title={project.title}
        description={project.description}
        path={location.pathname}
        image={project.image.startsWith('http') ? project.image : `https://mkerney.github.io${project.image}`}
      />
      <Navbar onOpenSearch={openPalette} />
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <Sidebar project={project} links={links} />
        <div className="min-w-0 flex-1">
          <Link
            to="/"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent lg:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <Breadcrumbs items={breadcrumbItems} />
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </div>
      <Footer />
      <CommandPalette open={open} onClose={closePalette} />
      <ToastContainer />
    </div>
  );
}
