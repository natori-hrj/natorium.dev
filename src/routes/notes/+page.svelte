<script lang="ts">
	import PostList from '#lib/components/PostList.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { siteName } from '#lib/site';

	let { data } = $props();
</script>

<Seo title={`notes — ${siteName}`} description="A learning journal by natori." path="/notes" />

<h1>notes</h1>
{#if data.notes.length}
	<PostList posts={data.notes} route="/notes/[slug]" />
{:else}
	<p>No notes yet.</p>
{/if}
