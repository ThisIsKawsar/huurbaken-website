import type { APIRoute } from 'astro';
import { routes, languages } from '../i18n/routes';

const skip = new Set(['thanks']);

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const urls = Object.entries(routes)
    .filter(([key]) => !skip.has(key))
    .flatMap(([, r]) =>
      languages.map(
        (l) => `  <url>
    <loc>${abs(r[l])}</loc>
${languages.map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${abs(r[alt])}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(r.nl)}"/>
  </url>`
      )
    );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
