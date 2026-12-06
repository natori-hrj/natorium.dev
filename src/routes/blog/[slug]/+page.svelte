<script lang="ts">
	import Article from '#lib/components/Article.svelte';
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

<Article
	title={data.metadata.title}
	date={data.metadata.date}
	lang={data.metadata.lang}
	html={data.html}
	readingTime={data.readingTime}
	backRoute="/blog"
	backLabel="all posts"
/>
