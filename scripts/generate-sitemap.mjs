import { writeFileSync } from 'node:fs';
import { siteConfig } from '../src/data/siteConfig.js';
import monthlyReports from '../src/data/monthlyReports.js';
import { reportPath } from '../src/utils/accounting.js';

const base = siteConfig.url.replace(/\/$/, '');
const paths = ['/', '/community', '/donations', '/transparency', '/about', '/contact'];
[...new Set(monthlyReports.filter((r) => r.published === true).map((r) => r.year))].sort().forEach((y) => paths.push(`/transparency/${y}`));
monthlyReports.filter((r) => r.published === true).forEach((r) => paths.push(reportPath(r)));
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
  .map((p) => `  <url><loc>${base}${p}</loc></url>`)
  .join('\n')}\n</urlset>\n`;
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n${/example\.com/i.test(base) ? '' : `\nSitemap: ${base}/sitemap.xml\n`}`);
console.log(`Sitemap written (${paths.length} URLs) for ${base}${/example\.com/i.test(base) ? '  (set your real domain in src/data/siteConfig.js)' : ''}`);
