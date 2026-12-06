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

{#snippet sectionLinks()}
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
{/snippet}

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
			{@render sectionLinks()}
		</nav>
	</header>

	<main id="main" tabindex="-1">
		{@render children()}
	</main>

	<footer class="site-footer" id="contact">
		<nav class="footer-nav" aria-label="Footer navigation">
			<a href={resolve('/')} aria-current={page.route.id === '/' ? 'page' : undefined}>Home</a>
			{@render sectionLinks()}
		</nav>
		<div class="footer-icons">
			<a href="https://github.com/natori-hrj" aria-label="GitHub" title="GitHub">
				<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
					<path
						d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
					/>
				</svg>
			</a>
			<a href="https://x.com/natorium_dev" aria-label="X" title="X">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path
						d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.491h2.039L6.487 3.24H4.3l13.31 17.404Z"
					/>
				</svg>
			</a>
			<a href={resolve('/rss.xml')} aria-label="RSS" title="RSS">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<circle cx="5" cy="19" r="2" fill="currentColor" />
					<path
						d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"
						stroke="currentColor"
						stroke-width="2.5"
						stroke-linecap="round"
					/>
				</svg>
			</a>
		</div>
		<span>natorium.dev</span>
	</footer>
</div>
