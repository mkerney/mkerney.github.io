import type { ProfileData, SkillCategory } from '@/types/project';

export const profile: ProfileData = {
  name: 'Mohan Kerney',
  title: 'Software Engineer & Builder',
  bio: 'I design and ship modern web applications with a focus on clean architecture, performance, and delightful user experiences. This portfolio hosts multiple independent projects from a single GitHub Pages deployment.',
  location: 'Hyderabad, India',
  email: 'hello@mkerney.dev',
  github: 'https://github.com/mkerney',
  linkedin: 'https://linkedin.com/in/mkerney',
  avatar: '/avatar.svg',
};

export const skills: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  },
  {
    name: 'Backend & Data',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  },
  {
    name: 'DevOps & Tools',
    skills: ['GitHub Actions', 'Docker', 'CI/CD', 'GitHub Pages', 'AWS'],
  },
];

export interface RecentUpdate {
  id: string;
  title: string;
  description: string;
  date: string;
  projectId?: string;
}

export const recentUpdates: RecentUpdate[] = [
  {
    id: '1',
    title: 'Dashboard analytics refresh',
    description: 'Added real-time charts and export functionality.',
    date: '2026-07-18',
    projectId: 'dashboard',
  },
  {
    id: '2',
    title: 'Schools directory search',
    description: 'Improved filtering and map integration.',
    date: '2026-07-12',
    projectId: 'schools',
  },
  {
    id: '3',
    title: 'Cars catalog update',
    description: 'New vehicle comparison feature and UI polish.',
    date: '2026-07-05',
    projectId: 'cars',
  },
  {
    id: '4',
    title: 'Portfolio launch',
    description: 'Multi-project GitHub Pages architecture deployed.',
    date: '2026-07-01',
  },
];

export const SITE_URL = 'https://mkerney.github.io';
export const SITE_NAME = 'Mohan Kerney — Portfolio';
