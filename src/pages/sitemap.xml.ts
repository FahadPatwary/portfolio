import type { APIRoute } from 'astro';

// Change a page's date when its content really changes. Search engines ignore dates they can't trust.
const pages = [
  { path: '/', updated: '2026-12-31', photo: true },
  { path: '/about/', updated: '2026-12-31', photo: true },
  { path: '/gymrep/', updated: '2026-12-31' },
  { path: '/paperink/', updated: '2026-12-31' },
  { path: '/research/', updated: '2026-12-31' },
  { path: '/cv/', updated: '2026-12-31' },
];

export const GET: APIRoute = ({ site }) => {
  const at = (path: string) => new URL(path, site).href;
  const urls = pages.map(({ path, updated, photo }) =>
    `  <url><loc>${at(path)}</loc><lastmod>${updated}</lastmod>${photo ? `<image:image><image:loc>${at('/fahad-ahmed-patwary.jpg')}</image:loc></image:image>` : ''}</url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
