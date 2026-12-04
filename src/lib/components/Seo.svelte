<script lang="ts">
	import { siteName, siteUrl } from '#lib/site';

	type SeoProps = {
		title: string;
		description: string;
		path: string;
		type?: 'website' | 'article';
		publishedTime?: string;
		tags?: string[];
		lang?: string;
	};

	const imageUrl = `${siteUrl}/social-card-v2.jpg`;
	const imageAlt =
		'An illustration of a person with glasses looking up at gold stars over a snowy village.';

	let {
		title,
		description,
		path,
		type = 'website',
		publishedTime,
		tags = [],
		lang = 'en'
	}: SeoProps = $props();

	const canonicalUrl = $derived(`${siteUrl}${path}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:locale" content={lang === 'ja' ? 'ja_JP' : 'en_US'} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:creator" content="@natorium_dev" />
	<meta name="twitter:image" content={imageUrl} />
	<meta name="twitter:image:alt" content={imageAlt} />

	{#if type === 'article' && publishedTime}
		<meta property="article:published_time" content={publishedTime} />
	{/if}
	{#if type === 'article'}
		{#each tags as tag (tag)}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}
</svelte:head>
