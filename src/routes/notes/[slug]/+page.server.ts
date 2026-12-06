import { findNote } from '#lib/notes.server';
import { error } from '@sveltejs/kit';
import { render } from 'svelte/server';

export function load({ params }) {
	const note = findNote(params.slug);
	if (!note) error(404, 'Note not found');

	const { content, ...metadata } = note;
	return { metadata, html: render(content).body };
}
