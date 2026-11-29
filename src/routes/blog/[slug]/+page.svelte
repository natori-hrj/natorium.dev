<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatPostDate } from '#lib/blog';
	import Seo from '#lib/components/Seo.svelte';
	import { postPath, siteName } from '#lib/site';

	let { data } = $props();
</script>

<Seo
	title={`${data.metadata.title} — ${siteName}`}
	description={data.metadata.description}
	path={postPath(data.metadata.slug)}
	type="article"
	publishedTime={data.metadata.date}
	tags={data.metadata.tags}
	lang={data.metadata.lang}
/>

<article lang={data.metadata.lang}>
	<header>
		<a href={resolve('/blog')}>← all posts</a>
		<h1>{data.metadata.title}</h1>
		<p>
			<time datetime={data.metadata.date}>{formatPostDate(data.metadata.date)}</time>
			<span aria-hidden="true"> · </span>
			{data.readingTime} min read
		</p>
	</header>

	<div class="article-body prose">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- The server renders published, repository-authored Markdown only. -->
		{@html data.html}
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
