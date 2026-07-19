import type { ProjectConfig } from '@/types/project';

type ProjectModule = {
  projectConfig: ProjectConfig;
};

const projectModules = import.meta.glob<ProjectModule>('./*/index.ts', {
  eager: true,
});

/** All registered projects, sorted by most recently updated. */
export const projects: ProjectConfig[] = Object.values(projectModules)
  .map((module) => module.projectConfig)
  .sort(
    (a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime(),
  );

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectById(id: string): ProjectConfig | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectByRoute(route: string): ProjectConfig | undefined {
  const normalized = route.startsWith('/') ? route : `/${route}`;
  return projects.find((project) => project.route === normalized);
}

export function searchProjects(query: string): ProjectConfig[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return projects;

  return projects.filter((project) => {
    const haystack = [
      project.title,
      project.description,
      ...project.tags,
      ...project.technologies,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}
