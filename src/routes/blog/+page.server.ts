import { publishedPosts } from '#lib/blog.server';

export function load() {
	return { posts: publishedPosts };
}
