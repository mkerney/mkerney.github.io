import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Command, Moon, Search, Sun, Laptop } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/projects/registry';
import { useKeyboardShortcut } from '@/shared/hooks';
import { useTheme } from '@/shared/hooks/useTheme';
import type { SearchResult } from '@/types/project';
import { cn } from '@/shared/utils/cn';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { setTheme } = useTheme();

  const results = useMemo<SearchResult[]>(() => {
    const normalized = query.trim().toLowerCase();

    const projectResults = projects
      .filter((project) => {
        if (!normalized) return true;
        return [project.title, project.description, ...project.tags, ...project.technologies]
          .join(' ')
          .toLowerCase()
          .includes(normalized);
      })
      .map((project) => ({
        id: project.id,
        title: project.title,
        description: project.description,
        href: project.route,
        type: 'project' as const,
        icon: project.icon,
      }));

    const actions = [
      {
        id: 'theme-light',
        title: 'Switch to light theme',
        description: 'Use light color scheme',
        href: '#theme-light',
        type: 'action' as const,
        icon: Sun,
      },
      {
        id: 'theme-dark',
        title: 'Switch to dark theme',
        description: 'Use dark color scheme',
        href: '#theme-dark',
        type: 'action' as const,
        icon: Moon,
      },
      {
        id: 'theme-system',
        title: 'Use system theme',
        description: 'Match operating system preference',
        href: '#theme-system',
        type: 'action' as const,
        icon: Laptop,
      },
      {
        id: 'home',
        title: 'Go to homepage',
        description: 'Return to portfolio landing page',
        href: '/',
        type: 'page' as const,
        icon: Command,
      },
    ].filter((action) => !normalized || action.title.toLowerCase().includes(normalized));

    return [...projectResults, ...actions];
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    if (result.href.startsWith('#theme-')) {
      const theme = result.href.replace('#theme-', '') as 'light' | 'dark' | 'system';
      setTheme(theme);
    } else {
      navigate(result.href);
    }
    setQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[70] flex items-start justify-center p-4 pt-[12vh]">
          <motion.button
            type="button"
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            aria-label="Close command palette"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-glass"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-5 w-5 text-muted" aria-hidden="true" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, pages, and actions…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
                aria-label="Search"
              />
              <kbd className="hidden rounded-md border border-border px-2 py-1 text-xs text-muted sm:inline">
                Esc
              </kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 ? (
                <li className="px-3 py-8 text-center text-sm text-muted">No results found.</li>
              ) : (
                results.map((result) => {
                  const Icon = result.icon;
                  return (
                    <li key={result.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(result)}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {Icon ? (
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                            <Icon className="h-4 w-4" />
                          </span>
                        ) : null}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-slate-900 dark:text-white">
                            {result.title}
                          </span>
                          <span className="block truncate text-sm text-muted">
                            {result.description}
                          </span>
                        </span>
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                            result.type === 'project'
                              ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                          )}
                        >
                          {result.type}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

export function useCommandPalette() {
  const [open, setOpen] = useState(false);

  useKeyboardShortcut('k', () => setOpen(true), { meta: true });
  useKeyboardShortcut('k', () => setOpen(true), { ctrl: true });

  return {
    open,
    openPalette: () => setOpen(true),
    closePalette: () => setOpen(false),
  };
}
