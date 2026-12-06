<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatPostDate } from '#lib/blog';

	let {
		title,
		date,
		lang,
		html,
		readingTime,
		backRoute,
		backLabel
	}: {
		title: string;
		date: string;
		lang?: string;
		html: string;
		readingTime?: number;
		backRoute: '/blog' | '/notes';
		backLabel: string;
	} = $props();
</script>

<article {lang}>
	<header>
		<a href={resolve(backRoute)}>← {backLabel}</a>
		<h1>{title}</h1>
		<p>
			<time datetime={date}>{formatPostDate(date)}</time>
			{#if readingTime !== undefined}
				<span aria-hidden="true"> · </span>
				{readingTime} min read
			{/if}
		</p>
	</header>

	<div class="article-body prose">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- The server renders published, repository-authored Markdown only. -->
		{@html html}
	</div>
</article>

<style>
	header {
		border-bottom: 1px solid var(--soft-line);
		padding-bottom: 16px;
		margin-bottom: 24px;
	}

	header a,
	header p {
		font-size: 14px;
	}

	header p {
		color: var(--muted);
		margin-top: 6px;
	}

	h1 {
		font-size: 32px;
		margin-top: 10px;
	}

	.article-body {
		--tw-prose-body: var(--fg);
		--tw-prose-headings: var(--fg);
		--tw-prose-lead: var(--muted);
		--tw-prose-links: var(--link);
		--tw-prose-bold: var(--fg);
		--tw-prose-counters: var(--muted);
		--tw-prose-bullets: var(--muted);
		--tw-prose-hr: var(--soft-line);
		--tw-prose-quotes: var(--fg);
		--tw-prose-quote-borders: var(--line);
		--tw-prose-captions: var(--muted);
		--tw-prose-kbd: var(--fg);
		--tw-prose-code: var(--fg);
		--tw-prose-pre-code: var(--fg);
		--tw-prose-pre-bg: light-dark(#eee7dc, #26231e);
		--tw-prose-th-borders: var(--line);
		--tw-prose-td-borders: var(--soft-line);
		max-width: none;
		line-height: 1.6;
	}

	.article-body :global(pre) {
		overflow-x: auto;
	}

	.article-body :global(:is(pre, code, kbd)) {
		font-family: var(--mono);
	}

	.article-body :global(h2) {
		font-size: 22px;
	}

	@media (max-width: 520px) {
		h1 {
			font-size: 26px;
		}
	}
</style>
