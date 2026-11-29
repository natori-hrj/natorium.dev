<script lang="ts">
	import { onMount } from 'svelte';

	let ready = $state(false);
	let dark = $state(false);

	let sync: () => void;

	onMount(() => {
		const osTheme = matchMedia('(prefers-color-scheme: dark)');
		sync = () => {
			const theme = document.documentElement.dataset.theme;
			dark = theme ? theme === 'dark' : osTheme.matches;
			document
				.querySelector('meta[name="theme-color"]')
				?.setAttribute('content', getComputedStyle(document.body).backgroundColor);
		};
		sync();
		ready = true;
		osTheme.addEventListener('change', sync);
		return () => osTheme.removeEventListener('change', sync);
	});

	function toggle() {
		const theme = dark ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// The choice still applies in this document.
		}
		sync();
	}
</script>

{#if ready}
	<button type="button" aria-label="Dark theme" aria-pressed={dark} onclick={toggle}>
		<svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
			<circle cx="10" cy="10" r="7.75" stroke="currentColor" stroke-width="1.5" />
			<path d="M10 2.25a7.75 7.75 0 0 0 0 15.5Z" fill="currentColor" />
		</svg>
	</button>
{/if}

<style>
	button {
		display: inline-grid;
		place-items: center;
		min-width: 44px;
		min-height: 44px;
		cursor: pointer;
	}
</style>
