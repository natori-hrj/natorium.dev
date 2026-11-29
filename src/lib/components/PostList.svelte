<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatPostDate, type PublishedPost } from '#lib/blog';

	let { posts, heading = 'h2' }: { posts: PublishedPost[]; heading?: 'h2' | 'h3' } = $props();
</script>

<ul class="site-list" role="list">
	{#each posts as { slug, title, date } (slug)}
		<li>
			<svelte:element this={heading} class="post-title">
				<a href={resolve('/blog/[slug]', { slug })}>{title}</a>
			</svelte:element>
			<time datetime={date}>{formatPostDate(date)}</time>
		</li>
	{/each}
</ul>

<style>
	.site-list > li + li {
		margin-top: 13px;
	}

	time {
		display: block;
		margin-top: 2px;
		color: var(--muted);
		font-size: 14px;
		line-height: 1.45;
	}

	@media (min-width: 560px) {
		li {
			display: grid;
			grid-template-columns: 110px minmax(0, 1fr);
			gap: 0 12px;
			align-items: baseline;
		}

		.post-title {
			grid-area: 1 / 2;
		}

		time {
			grid-area: 1 / 1;
		}
	}
</style>
