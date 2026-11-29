<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatPostDate, type PublishedPost } from '#lib/blog';

	let { posts, heading = 'h2' }: { posts: PublishedPost[]; heading?: 'h2' | 'h3' } = $props();
</script>

<ul class="site-list" role="list">
	{#each posts as { slug, title, date } (slug)}
		<li>
			<svelte:element this={heading}>
				<a href={resolve('/blog/[slug]', { slug })}>{title}</a>
			</svelte:element>
			<time datetime={date}>{formatPostDate(date)}</time>
		</li>
	{/each}
</ul>
