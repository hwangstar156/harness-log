import type { RequestHandler } from './$types';
import { getPosts } from '$lib/posts';
import { PUBLIC_SITE_URL } from '$env/static/public';

export const prerender = true;

export const GET: RequestHandler = async () => {
  const posts = await getPosts();
  const siteUrl = PUBLIC_SITE_URL || 'https://your-domain.com';

  const urls = [
    `<url><loc>${siteUrl}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
    ...posts.map(
      ({ slug, date }) =>
        `<url><loc>${siteUrl}/blog/${slug}</loc><lastmod>${date}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`
    )
  ].join('\n  ');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
