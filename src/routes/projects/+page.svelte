<script lang="ts">
	import ProjectList from '#lib/components/ProjectList.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { contributions, projects } from '#lib/projects';
	import { siteName } from '#lib/site';
</script>

<Seo
	title={`projects — ${siteName}`}
	description="Tools built by natori and selected contributions to open-source projects."
	path="/projects"
/>

<h1>projects</h1>

<section aria-labelledby="personal">
	<h2 id="personal">personal projects</h2>
	<ProjectList items={projects} />
</section>

<section aria-labelledby="contributions">
	<h2 id="contributions">open source contributions</h2>
	<ProjectList items={contributions} />
</section>
