# Docs site

- Pages are in `content/docs`. Add every new page to `meta.json` in its folder. Pages that are not listed there do not show in the menu.
- Pictures and videos belong in the storage bucket, never in this repository. The build does not check them. Reference them as `/media/<file name>`.
- Show videos with `<Video src="/media/tour.mp4" title="What the video shows" />`. Only link files that already exist in the bucket.
- Write for the readers of the product: short sentences, plain words, no marketing.
- Before you finish, run `bun run types:check`, `bun run lint` and `bun run build`.

## Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on TanStack Start. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/tanstack-start/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/tanstack-start/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/tanstack-start/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/tanstack-start/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.
