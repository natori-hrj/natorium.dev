<script lang="ts">
	import './layout.css';
	import Observatory from '#lib/components/Observatory.svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { siteName } from '#lib/site';

	let { children } = $props();

	const links = [
		{ route: '/blog', label: 'blog' },
		{ route: '/projects', label: 'projects' },
		{ route: '/about', label: 'about' }
	] as const;
</script>

<svelte:head>
	<link rel="alternate" type="application/rss+xml" title={siteName} href={resolve('/rss.xml')} />
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<div class="site">
	<header class="masthead">
		<Observatory />
		<div class="header-row">
			<a class="wordmark" href={resolve('/')}>{siteName}</a>
			<nav aria-label="Main navigation">
				{#each links as { route, label } (route)}
					<a
						href={resolve(route)}
						aria-current={page.route.id === route
							? 'page'
							: route === '/blog' && page.route.id === '/blog/[slug]'
								? 'location'
								: undefined}>{label}</a
					>
				{/each}
				<ThemeToggle />
			</nav>
		</div>
	</header>

	<main id="main" tabindex="-1">
		{@render children()}
	</main>

	<footer class="site-footer" id="contact">
		<div>
			<a href="https://github.com/natori-hrj">GitHub</a>
			<a href="https://x.com/nator1_hrj">X</a>
			<a href={resolve('/rss.xml')}>RSS</a>
		</div>
		<span>natorium.dev</span>
	</footer>
</div>
