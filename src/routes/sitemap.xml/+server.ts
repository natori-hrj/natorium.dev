import { publishedPosts } from '#lib/blog.server';
import { publishedNotes } from '#lib/notes.server';
import { escapeXml, notePath, postUrl, siteUrl } from '#lib/site';

const pages = ['', '/blog', '/notes', '/projects', '/about'];

export function GET() {
	const entries = [
		...pages.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`),
		...publishedPosts.map(
			({ slug, date }) =>
				`  <url><loc>${escapeXml(postUrl(slug))}</loc><lastmod>${escapeXml(date)}</lastmod></url>`
		),
		...publishedNotes.map(
			({ slug }) => `  <url><loc>${escapeXml(siteUrl + notePath(slug))}</loc></url>`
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
