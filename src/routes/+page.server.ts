import { publishedPosts } from '#lib/blog.server';
import { publishedNotes } from '#lib/notes.server';

export function load() {
	return { posts: publishedPosts.slice(0, 3), notes: publishedNotes.slice(0, 3) };
}
