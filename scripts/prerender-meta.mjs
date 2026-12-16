// After `vite build`: writes a copy of dist/index.html for every page with that page's own
// title, description and Open Graph tags, so WhatsApp / Facebook previews work (they don't run JavaScript).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { siteConfig } from '../src/data/siteConfig.js';
import translations from '../src/data/translations.js';
import monthlyReports from '../src/data/monthlyReports.js';
import { periodLabel, reportPath } from '../src/utils/accounting.js';

const dist = new URL('../dist/', import.meta.url);
if (!existsSync(new URL('index.html', dist))) { console.error('dist/index.html not found. Run vite build first.'); process.exit(1); }
const real = !/example\.com/i.test(siteConfig.url);
const base = siteConfig.url.replace(/\/$/, '');
if (!real) console.warn('NOTE: siteConfig.url is still example.com. Canonical/og:url tags are skipped until you set your real domain.');
const html = readFileSync(new URL('index.html', dist), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const m = translations.en.meta;

const pages = [
  ['/', m.home], ['/community', m.community], ['/donations', m.donations],
  ['/transparency', m.transparency], ['/about', m.about], ['/contact', m.contact],
];
monthlyReports.filter((r) => r.published === true).forEach((r) =>
  pages.push([reportPath(r), { title: `${periodLabel(r)} — Monthly Report — Youth Club Unofficial`, desc: `${m.report.desc} (${periodLabel(r)})` }]),
);

function build(path, meta, extra = '') {
  const url = `${base}${path === '/' ? '/' : path}`;
  let h = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(meta.desc)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(meta.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(meta.desc)}"`)
    .replace(/(<meta property="og:image" content=")[^"]*"/, real ? `$1${base}/og-image.png"` : '$1/og-image.png"');
  const canon = real ? `    <meta property="og:url" content="${url}" />\n    <link rel="canonical" href="${url}" />\n` : '';
  h = h.replace('</head>', `${canon}${extra}  </head>`);
  return h;
}

[...new Set(monthlyReports.filter((r) => r.published === true).map((r) => r.year))].forEach((y) =>
  pages.push([`/transparency/${y}`, { title: `${y} — ${m.year.title} — Youth Club Unofficial`, desc: m.year.desc }]),
);

pages.forEach(([path, meta]) => {
  if (path === '/') return writeFileSync(new URL('index.html', dist), build(path, meta));
  const dir = new URL(`.${path}/`, dist);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('index.html', dir), build(path, meta));
});
writeFileSync(new URL('404.html', dist), build('/404', m.notFound, '    <meta name="robots" content="noindex" />\n'));
console.log(`Prerendered meta for ${pages.length} pages + 404.html`);
