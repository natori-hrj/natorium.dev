import { publishedPosts } from '#lib/blog.server';
import { escapeXml, postUrl, siteUrl } from '#lib/site';

const pages = ['', '/blog', '/projects', '/about'];

export function GET() {
	const entries = [
		...pages.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`),
		...publishedPosts.map(
			({ slug, date }) =>
				`  <url><loc>${escapeXml(postUrl(slug))}</loc><lastmod>${escapeXml(date)}</lastmod></url>`
		)
	];

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
