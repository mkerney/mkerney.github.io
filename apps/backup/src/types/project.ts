import type { RouteObject } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';

export interface ProjectRoutesModule {
  routes: RouteObject[];
  navLinks?: Array<{ label: string; to: string }>;
}

export interface ProjectConfig {
  id: string;
  title: string;
  description: string;
  route: string;
  icon: LucideIcon;
  image: string;
  tags: string[];
  technologies: string[];
  featured: boolean;
  lastUpdated: string;
  loadRoutes: () => Promise<ProjectRoutesModule>;
}

export interface ProfileData {
  name: string;
  title: string;
  bio: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  avatar: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'error' | 'warning';
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  href: string;
  type: 'project' | 'page' | 'action';
  icon?: LucideIcon;
}
