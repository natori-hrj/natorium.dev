import { publishedNotes } from '#lib/notes.server';

export function load() {
	return { notes: publishedNotes };
}
