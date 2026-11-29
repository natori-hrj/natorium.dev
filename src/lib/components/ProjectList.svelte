<script lang="ts">
	import type { projects } from '#lib/projects';

	let { items }: { items: typeof projects } = $props();
</script>

<ul class="site-list" role="list">
	{#each items as { name, description, url } (url)}
		<li>
			<h3>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- These are external GitHub URLs from the project catalog. -->
				<a href={url}>{name}</a>
			</h3>
			<p>{description}</p>
		</li>
	{/each}
</ul>
