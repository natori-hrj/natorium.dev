export const siteName = 'natorium';
export const siteUrl = 'https://natorium.dev';
export const siteDescription =
	'Notes and projects by natori on application security, Linux, and how software gets built.';

export function postPath(slug: string) {
	return `/blog/${encodeURIComponent(slug)}`;
}

export function postUrl(slug: string) {
	return `${siteUrl}${postPath(slug)}`;
}

export function notePath(slug: string) {
	return `/notes/${encodeURIComponent(slug)}`;
}

export function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}
