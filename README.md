# beacleaner Astro blog

Astro site for the beacleaner.com blog, built 2026-12-01. The 1,750 `.mdx`
posts in `~/workspace/Post/mdx` are copied here untouched into
`src/content/posts/` — they already import Astro components
(`~/components/ui/TopPicks.astro` and `~/components/ui/AmazonProducts.astro`),
so the site only needed the shell: layout, the two components, home page,
and `/post/[slug]` route. A `~` → `./src` Vite alias in `astro.config.mjs`
makes those imports resolve.

## Status (2026-12-01)

- `npm install` — done, 326 packages.
- First `npm run build` ran out of memory (default ~2 GB Node heap, 1,750 MDX
  pages). Fixed by raising the heap: the `build` script now sets
  `NODE_OPTIONS=--max-old-space-size=4096`.
- **Build verified 2026-12-01 ~17:39 Dhaka: 1,751 pages built in 207s**
  (1,750 posts + home). Spot-checked
  `/post/best-1-5-cup-rice-cooker/` — Top Picks section, 16 Amazon price
  links, and the canonical link all render. Output in `dist/` (129 MB).
- Colours: forest green / soft gold / ivory, matching the beacleaner brand.

## Run locally

```sh
npm install
npm run dev    # http://localhost:4321
npm run build  # static output in dist/
```

## Deploy to Vercel (needs the user's GitHub sign-in)

1. Push this folder to GitHub (e.g. a new repo, or into tasnim-shah/Post).
2. In Vercel, import the repo — framework preset Astro, build command
   `npm run build`, output directory `dist`.
3. Vercel login is via GitHub (tasnim-shah); the earlier login card expired
   on 2026-12-01 because the GitHub sign-in was never entered. Restart it
   when the user is ready.

## Notes

- Frontmatter is identical across all 1,750 posts (publishDate, author,
  title, excerpt, image, category, tags, metadata.canonical) — enforced by
  the content-collection schema in `src/content.config.ts`.
- Canonical links are kept from each post's frontmatter, so SEO/traffic
  should carry over from beacleaner.com.
- The old Rust/Actix demo blog is separate: `~/workspace/actix-markdown-blog`.
  Astro is the recommended permanent home for the blog.
