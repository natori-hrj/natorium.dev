<script lang="ts">
	import './layout.css';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';
	import { siteName } from '#lib/site';

	let { children } = $props();

	const links = [
		{ route: '/blog', label: 'blog' },
		{ route: '/notes', label: 'notes' },
		{ route: '/projects', label: 'projects' },
		{ route: '/about', label: 'about' }
	] as const;
</script>

<svelte:head>
	{#if import.meta.env.PROD}
		<script defer src="/_vercel/insights/script.js"></script>
	{/if}
	<link rel="alternate" type="application/rss+xml" title={siteName} href={resolve('/rss.xml')} />
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<div class="site">
	<header class="masthead">
		<div class="masthead-top">
			<a class="wordmark" href={resolve('/')}>{siteName}</a>
			<ThemeToggle />
		</div>
		<div
			class="masthead-image"
			aria-hidden="true"
			style:--masthead-light="url('{asset('masthead.webp')}')"
			style:--masthead-dark="url('{asset('masthead-dark.webp')}')"
		></div>
		<nav class="masthead-nav" aria-label="Main navigation">
			{#each links as { route, label } (route)}
				<a
					href={resolve(route)}
					aria-current={page.route.id === route
						? 'page'
						: page.route.id?.startsWith(`${route}/`)
							? 'location'
							: undefined}>{label}</a
				>
			{/each}
		</nav>
	</header>

	<main id="main" tabindex="-1">
		{@render children()}
	</main>

	<footer class="site-footer" id="contact">
		<div>
			<a href="https://github.com/natori-hrj">GitHub</a>
			<a href="https://x.com/natorium_dev">X</a>
			<a href={resolve('/rss.xml')}>RSS</a>
		</div>
		<span>natorium.dev</span>
	</footer>
</div>
