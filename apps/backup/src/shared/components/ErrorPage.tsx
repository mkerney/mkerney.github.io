import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

interface ErrorPageProps {
  title?: string;
  description?: string;
  showHomeLink?: boolean;
}

export function ErrorPage({
  title = 'Something went wrong',
  description = 'An unexpected error occurred. Please try again or return home.',
  showHomeLink = true,
}: ErrorPageProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <Card className="max-w-lg text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-300">
          <AlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
        <p className="mt-2 text-muted">{description}</p>
        {showHomeLink ? (
          <div className="mt-6">
            <Link to="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
