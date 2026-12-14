import { NavLink } from 'react-router-dom';
import type { ProjectConfig } from '@/types/project';
import { cn } from '@/shared/utils/cn';

interface SidebarProps {
  project: ProjectConfig;
  links: Array<{ label: string; to: string }>;
}

export function Sidebar({ project, links }: SidebarProps) {
  const Icon = project.icon;

  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-24 space-y-6">
        <div className="rounded-2xl border border-border bg-surface-elevated p-4 shadow-soft">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{project.title}</p>
              <p className="text-xs text-muted">Project workspace</p>
            </div>
          </div>
          <nav aria-label={`${project.title} navigation`}>
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === project.route}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-xl px-3 py-2 text-sm font-medium transition',
                        isActive
                          ? 'bg-accent/10 text-accent'
                          : 'text-muted hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </aside>
  );
}
