import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import { SEOHead } from '@/shared/components/SEOHead';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

export function NotFound() {
  return (
    <>
      <SEOHead title="Page Not Found" description="The page you requested does not exist." path="/404" />
      <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <Card className="max-w-lg text-center">
          <p className="text-6xl font-bold text-accent">404</p>
          <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
            Page not found
          </h1>
          <p className="mt-2 text-muted">
            The page you are looking for might have been moved or does not exist.
          </p>
          <div className="mt-6">
            <Link to="/">
              <Button>
                <HomeIcon className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </>
  );
}
