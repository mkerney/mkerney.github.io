import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = 'https://mkerney.github.io';

const paths = [
  '/',
  '/backup/',
  '/backup/cars',
  '/backup/cars/catalog',
  '/backup/schools',
  '/backup/schools/directory',
  '/backup/inventory',
  '/backup/dashboard',
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <changefreq>weekly</changefreq>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(process.cwd(), 'dist', 'sitemap.xml'), sitemap);
console.log(`Generated sitemap with ${paths.length} URLs.`);
