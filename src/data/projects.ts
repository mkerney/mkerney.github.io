export interface AppLink {
  id: string;
  title: string;
  description: string;
  href: string;
  tags: string[];
}

/**
 * Apps that live under their own URL path on this same deployment.
 * To add a new one: build it into dist/<name>/ and add an entry here.
 */
export const apps: AppLink[] = [
  {
    id: 'cars',
    title: 'Cars Catalog',
    description: 'Browse, search and compare cars from a catalogue.',
    href: '/backup/cars',
    tags: ['React', 'Search', 'Filters'],
  },
  {
    id: 'schools',
    title: 'Schools Directory',
    description: 'Find schools and narrow the list by city and board.',
    href: '/backup/schools',
    tags: ['Directory', 'Filters'],
  },
  {
    id: 'inventory',
    title: 'Inventory Manager',
    description: 'Track stock, prices and low-stock items in tables.',
    href: '/backup/inventory',
    tags: ['Tables', 'State'],
  },
  {
    id: 'dashboard',
    title: 'Analytics Dashboard',
    description: 'Charts and summary cards for product numbers.',
    href: '/backup/dashboard',
    tags: ['Charts', 'Dashboard'],
  },
];

/** The full earlier portfolio, kept as an archive. */
export const archive: AppLink = {
  id: 'backup',
  title: 'Earlier portfolio (archive)',
  description: 'The previous multi-project site, still live with all four apps inside it.',
  href: '/backup/',
  tags: ['Archive', 'React Router'],
};
