<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { siteName } from '#lib/site';
</script>

<svelte:head>
	<title>{page.status} — {siteName}</title>
</svelte:head>

<div class="error">
	<h1>{page.status}</h1>
	<p>{page.error?.message ?? 'Page not found'}</p>
	<a class="more" href={resolve('/')}>← home</a>
</div>
