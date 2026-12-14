import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Command, Github, Linkedin, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { projects } from '@/projects/registry';
import { Button } from '@/shared/components/Button';
import { useTheme } from '@/shared/hooks/useTheme';
import { profile } from '@/shared/utils/site-data';
import { cn } from '@/shared/utils/cn';

interface NavbarProps {
  onOpenSearch: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-surface/80 backdrop-blur-glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-sm font-bold text-accent-foreground">
            MK
          </span>
          <span className="hidden font-semibold text-slate-900 dark:text-white sm:inline">
            {profile.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {projects.slice(0, 4).map((project) => (
            <NavLink
              key={project.id}
              to={project.route}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-3 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-accent/10 text-accent'
                    : 'text-muted hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white',
                )
              }
            >
              {project.title}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenSearch}
            aria-label="Open command palette"
            className="hidden sm:inline-flex"
          >
            <Search className="h-4 w-4" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-[10px] text-muted lg:inline">
              ⌘K
            </kbd>
          </Button>
          <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
            {resolvedTheme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border px-4 py-4 md:hidden">
          <nav className="space-y-1" aria-label="Mobile navigation">
            <Link
              to="/"
              className="block rounded-xl px-3 py-2 text-sm font-medium text-muted"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
            {projects.map((project) => (
              <Link
                key={project.id}
                to={project.route}
                className="block rounded-xl px-3 py-2 text-sm font-medium text-muted"
                onClick={() => setMobileOpen(false)}
              >
                {project.title}
              </Link>
            ))}
            <button
              type="button"
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted"
              onClick={() => {
                onOpenSearch();
                setMobileOpen(false);
              }}
            >
              <Command className="h-4 w-4" />
              Command palette
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-elevated/50">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite, and GitHub Pages.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
