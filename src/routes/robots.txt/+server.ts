import type { RequestHandler } from './$types';
import { PUBLIC_SITE_URL } from '$env/static/public';

export const prerender = true;

export const GET: RequestHandler = () => {
  const siteUrl = PUBLIC_SITE_URL || 'https://your-domain.com';

  return new Response(
    `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
    { headers: { 'Content-Type': 'text/plain' } }
  );
};
