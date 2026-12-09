<script lang="ts">
	import Article from '#lib/components/Article.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { notePath, siteName } from '#lib/site';

	let { data } = $props();
</script>

<Seo
	title={`${data.metadata.title} — ${siteName}`}
	description={data.metadata.description}
	path={notePath(data.metadata.slug)}
	type="article"
	publishedTime={data.metadata.date}
	lang={data.metadata.lang}
/>

<Article
	title={data.metadata.title}
	date={data.metadata.date}
	lang={data.metadata.lang}
	html={data.html}
	backRoute="/notes"
	backLabel="all notes"
/>
