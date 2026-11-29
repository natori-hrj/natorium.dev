import type { BlogPostMetadata, PublishedPost } from '#lib/blog';

const metadataFiles = import.meta.glob<BlogPostMetadata>('/src/routes/blog/posts/*.md', {
	eager: true,
	import: 'metadata'
});

export const publishedPosts: PublishedPost[] = Object.entries(metadataFiles)
	.filter(([, metadata]) => metadata.published !== false)
	.map(([path, metadata]) => {
		const slug = path.slice('/src/routes/blog/posts/'.length, -'.md'.length);
		const description = metadata.description?.trim();
		if (!description) throw new Error(`Published post "${slug}" needs a description for RSS.`);
		return { ...metadata, slug, description };
	})
	.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'en'));
