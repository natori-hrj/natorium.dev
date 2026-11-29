<script lang="ts">
	import { resolve } from '$app/paths';
	import PostList from '#lib/components/PostList.svelte';
	import ProjectList from '#lib/components/ProjectList.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { projects } from '#lib/projects';
	import { siteDescription, siteName } from '#lib/site';

	let { data } = $props();
</script>

<Seo title={siteName} description={siteDescription} path="" />

<div class="intro">
	<h1>hi, i’m natori.</h1>
	<p>I build tools and write about application security, Linux, and how software gets built.</p>
</div>

<section id="work" aria-labelledby="projects">
	<h2 id="projects">projects</h2>
	<ProjectList items={projects.slice(0, 3)} />
	<a class="more" href={resolve('/projects')}>all projects →</a>
</section>

<section class="writing" aria-labelledby="writing">
	<h2 id="writing">recent writing</h2>
	<PostList posts={data.posts} heading="h3" />
	<a class="more" href={resolve('/blog')}>all posts →</a>
</section>
