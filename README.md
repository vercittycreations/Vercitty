# Vercitty Creations

The studio website, live at [vercittycreations.in](https://vercittycreations.in). React, TypeScript, Vite and Tailwind CSS, with Motion for animation.

## Development

Needs Node.js 20.19 or newer.

```sh
npm ci
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # finished site in dist/
npm run preview    # serves dist/
```

There are no environment variables.

## Structure

| Folder | Contents |
| --- | --- |
| `src/pages` | One file per route |
| `src/sections` | The homepage sections |
| `src/layouts` | Fixed background, navigation, footer, legal page layout |
| `src/components`, `src/animations`, `src/hooks` | Shared pieces |
| `src/data` | Projects, team, photos, contact details, page titles and descriptions |
| `scripts/prerender.mjs` | Writes a finished HTML file for every route after the build |
| `design-assets` | Source material that is not published. Full-size originals are ignored by Git |

## Common changes

- **Project:** add it to `src/data/projects.ts`.
- **Photo:** save it as `public/images/editorial/<name>-640.webp`, `-960.webp` and `-1440.webp`, then add it to `src/data/photos.ts` and credit it in `ATTRIBUTIONS.md`.
- **Page:** add the route in `src/App.tsx`, its title and description in `src/data/seo.ts`, and its address in `public/sitemap.xml`.

## Deployment

Vercel builds every push. `main` goes to the live site and other branches get a preview. Headers, caching and clean URLs are set in `vercel.json`.
