import type { APIRoute } from 'astro';

// Solo páginas públicas. El portal de clientes queda fuera a propósito.
const PATHS = ['/', '/catalogo', '/refrendo-coa-puebla'];

export const GET: APIRoute = () => {
  const urls = PATHS.map((path) => `  <url><loc>https://www.verticeehs.com${path}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
