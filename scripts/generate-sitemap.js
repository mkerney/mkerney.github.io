import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = 'https://mkerney.github.io';

const paths = [
  '/',
  '/404',
  '/cars',
  '/cars/catalog',
  '/schools',
  '/schools/directory',
  '/inventory',
  '/dashboard',
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${SITE_URL}${path === '/' ? '/' : path}</loc>
    <changefreq>weekly</changefreq>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(process.cwd(), 'dist', 'sitemap.xml'), sitemap);
console.log(`Generated sitemap with ${paths.length} URLs.`);
