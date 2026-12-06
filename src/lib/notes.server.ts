import { postDate } from '#lib/blog';
import type { Component } from 'svelte';

type NoteModule = {
	default: Component;
	metadata?: { title?: string; published?: boolean; lang?: string };
};

const files = import.meta.glob<NoteModule>('/src/routes/notes/entries/*.md', { eager: true });

const notes = Object.entries(files)
	.filter(([, file]) => file.metadata?.published !== false)
	.map(([path, file]) => {
		const slug = path.slice('/src/routes/notes/entries/'.length, -'.md'.length);
		const date = /^(\d{4}-\d{2}-\d{2})-.+$/.exec(slug)?.[1];
		if (!date || postDate(date).toJSON()?.slice(0, 10) !== date) {
			throw new Error(`Note "${slug}" needs a YYYY-MM-DD-name.md filename with a valid date.`);
		}
		const title = file.metadata?.title;
		if (typeof title !== 'string' || !title.trim()) {
			throw new Error(`Note "${slug}" needs a title in its frontmatter.`);
		}
		return { slug, date, title, lang: file.metadata?.lang, content: file.default };
	})
	.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'en'));

export const publishedNotes = notes.map(({ slug, date, title }) => ({ slug, date, title }));

export function findNote(slug: string) {
	return notes.find((note) => note.slug === slug);
}
