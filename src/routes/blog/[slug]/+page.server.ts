import { calculateReadingTime } from '#lib/blog';
import { publishedPosts } from '#lib/blog.server';
import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import { render } from 'svelte/server';

const posts = import.meta.glob<Component>('../posts/*.md', { import: 'default' });
const rawPosts = import.meta.glob<string>('../posts/*.md', {
	query: '?raw',
	import: 'default'
});

export async function load({ params }) {
	const metadata = publishedPosts.find((post) => post.slug === params.slug);
	if (!metadata) {
		throw error(404, `Post not found: ${params.slug}`);
	}

	const path = `../posts/${metadata.slug}.md`;
	const [content, markdown] = await Promise.all([posts[path](), rawPosts[path]()]);

	return {
		// Only render repository-authored, published Markdown; drafts are never client assets.
		html: render(content).body,
		metadata,
		readingTime: calculateReadingTime(markdown)
	};
}
