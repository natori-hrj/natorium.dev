<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { siteName } from '#lib/site';
</script>

<Seo
	title={`about — ${siteName}`}
	description="About natori, a software engineer exploring application security, Linux, and open source."
	path="/about"
/>

<div class="about">
	<h1>about</h1>
	<p>
		I’m natori, a software engineer based in Japan. This is where I share the tools I build and what
		I learn about application security, Linux, and open source.
	</p>
	<p>
		My background is in backend engineering and data platforms, including access control and
		reporting systems. I’ve also worked on evaluating AI applications, including GraphRAG.
	</p>

	<section aria-labelledby="tools">
		<h2 id="tools">tools</h2>
		<p>
			I use a ThinkPad running Omarchy, with Neovim, Ghostty, and Herdr. I work in Go, Rust, Python,
			and TypeScript across personal projects.
		</p>
	</section>
</div>
