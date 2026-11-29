<script lang="ts">
	import PostList from '#lib/components/PostList.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { siteName } from '#lib/site';

	let { data } = $props();
</script>

<Seo
	title={`blog — ${siteName}`}
	description="Technical articles and research notes by natori."
	path="/blog"
/>

<h1>blog</h1>
<PostList posts={data.posts} />
