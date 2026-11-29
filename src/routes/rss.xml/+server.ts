import { postDate } from '#lib/blog';
import { publishedPosts } from '#lib/blog.server';
import { escapeXml, postUrl, siteDescription, siteName, siteUrl } from '#lib/site';

export function GET() {
	const items = publishedPosts.slice(0, 20).map(({ slug, title, description, date }) => {
		const url = escapeXml(postUrl(slug));
		return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(description)}</description>
      <pubDate>${postDate(date).toUTCString()}</pubDate>
    </item>`;
	});

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteName}</title>
    <link>${siteUrl}/</link>
    <description>${escapeXml(siteDescription)}</description>
    <language>en</language>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>`,
		{ headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
	);
}
