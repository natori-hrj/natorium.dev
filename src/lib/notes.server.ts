import { postDate } from '#lib/blog';
import type { Component } from 'svelte';

type NoteModule = {
	default: Component;
	metadata?: {
		title?: string;
		description?: string;
		date?: string;
		published?: boolean;
		lang?: string;
	};
};

const files = import.meta.glob<NoteModule>('/src/routes/notes/entries/*.md', { eager: true });

const notes = Object.entries(files)
	.filter(([, file]) => file.metadata?.published !== false)
	.map(([path, file]) => {
		const slug = path.slice('/src/routes/notes/entries/'.length, -'.md'.length);
		const rawDate = file.metadata?.date;
		// mdsvex serializes unquoted YAML dates as midnight UTC timestamps.
		const date = typeof rawDate === 'string' ? rawDate.replace(/T00:00:00\.000Z$/, '') : undefined;
		if (!date || postDate(date).toJSON()?.slice(0, 10) !== date) {
			throw new Error(`Note "${slug}" needs a valid YYYY-MM-DD date in its frontmatter.`);
		}
		const title = file.metadata?.title;
		if (typeof title !== 'string' || !title.trim()) {
			throw new Error(`Note "${slug}" needs a title in its frontmatter.`);
		}
		const description = file.metadata?.description?.trim() || title;
		return { slug, date, title, description, lang: file.metadata?.lang, content: file.default };
	})
	.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'en'));

export const publishedNotes = notes.map(({ slug, date, title }) => ({ slug, date, title }));

export function findNote(slug: string) {
	return notes.find((note) => note.slug === slug);
}
