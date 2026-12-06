# natorium.dev

natori's personal website and blog.

## Tech Stack

- [SvelteKit](https://svelte.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [mdsvex](https://mdsvex.pngwn.io/)
- TypeScript

The self-hosted [IBM Plex Mono 2.5.0](https://github.com/IBM/plex/tree/c71cbdbeb76cae994c88a81f391f97748280dd35/packages/plex-mono)
WOFF2 files are distributed with their [SIL Open Font License](static/fonts/LICENSE.txt).

Published Markdown posts need a `description` in their frontmatter for the RSS feed.

## Writing a note

Add a Markdown file in `src/routes/notes/entries/`, for example `first-note.md`.
The filename sets the URL (`/notes/first-note`). You can change the title later and keep the same link.

```markdown
---
title: '今日気づいたこと'
date: '2026-12-06'
---

ここに本文を書く。
```

The title and date are required in the frontmatter. Add `published: false` to keep a draft private,
or `lang: ja` to mark Japanese text.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```
