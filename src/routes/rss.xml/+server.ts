import type { RequestHandler } from './$types';
import { getPosts } from '$lib/posts';
import { PUBLIC_SITE_URL } from '$env/static/public';

export const prerender = true;

export const GET: RequestHandler = async () => {
  const posts = await getPosts();
  const siteUrl = PUBLIC_SITE_URL || 'https://your-domain.com';

  const items = posts
    .map(
      ({ slug, title, date, description }) => `
    <item>
      <title><![CDATA[${title}]]></title>
      <link>${siteUrl}/blog/${slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${slug}</guid>
      <pubDate>${new Date(date).toUTCString()}</pubDate>
      <description><![CDATA[${description ?? ''}]]></description>
    </item>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>hwangjungmin.dev</title>
    <link>${siteUrl}</link>
    <description>Claude Code, AI, 개발 이야기</description>
    <language>ko</language>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'max-age=0, s-maxage=3600'
    }
  });
};
