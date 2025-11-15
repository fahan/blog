## Goals
- Deliver a WordPress‑like blog focused on speed, lightness, and excellent SEO
- Static‑first pages with near‑zero client JS; hydrate only interactive islands
- Clean authoring workflow (Markdown/MDX) with optional headless CMS
- Strong taxonomy (categories, tags), pagination, archives, RSS, sitemap, robots

## Tech Stack
- Framework: Astro (static‑first, partial hydration, top Lighthouse scores)
- Content: Markdown/MDX using Astro Content Collections (`src/content`)
- Styling: Tailwind CSS or vanilla CSS (minimal, tree‑shaken)
- Images: `@astrojs/image` for responsive images and optimization
- SEO: `@astrojs/sitemap`, canonical URLs, JSON‑LD, Open Graph/Twitter cards
- Optional CMS (Phase 3): Decap CMS (Git‑based) or headless (Sanity/Contentful)
- Deployment: Static hosting (Vercel, Netlify, Cloudflare Pages) or any CDN

## Core Features
- Posts and Pages with frontmatter: `title`, `description`, `slug`, `date`, `updated`, `author`, `categories`, `tags`, `coverImage`
- Listing with pagination, category and tag indexes, author pages
- Post detail with table of contents, code highlighting, responsive images
- Related posts, breadcrumbs, previous/next navigation
- RSS feed, XML sitemap, `robots.txt`

## SEO Strategy
- Per‑page `meta` and `link` tags: title, description, canonical, `noindex` handling
- JSON‑LD schemas: `Blog`, `BlogPosting`, `BreadcrumbList`, `Organization`
- Open Graph/Twitter: image, title, description; automatic OG image generation (Phase 2)
- Clean slugs, `hreflang` support for i18n (Phase 2)

## Performance Strategy
- Static generation for all public pages; incremental builds for CMS content
- Partial hydration only for interactive components (e.g., search, comments)
- Image optimization (AVIF/WebP), responsive `<picture>`, lazy‑loading
- Preload critical fonts, inline critical CSS, deferrable non‑critical CSS
- HTTP caching headers, immutable assets, CDN edge delivery

## Content Model
- Use Astro Content Collections: `posts`, `pages`, `authors`, `categories`, `tags`
- Frontmatter validation with Zod (type safety for content fields)
- Derive slugs from filenames, allow custom slugs in frontmatter
- Auto‑generate archives by year/month and taxonomy pages

## Routing
- `src/pages/index.astro` — home with latest posts
- `src/pages/posts/[slug].astro` — post detail
- `src/pages/page/[page].astro` — paginated listing
- `src/pages/categories/[category]/index.astro` — category listing
- `src/pages/tags/[tag]/index.astro` — tag listing
- `src/pages/authors/[author]/index.astro` — author listing
- `src/pages/rss.xml.js` — RSS feed
- `src/pages/sitemap.xml.js` — sitemap (or plugin)
- `public/robots.txt`

## UI/Theme
- Minimal, accessible design, high contrast, semantic HTML
- Components: `Layout`, `Header`, `Footer`, `PostCard`, `TagList`, `Pagination`, `Breadcrumbs`
- Dark mode via `prefers-color-scheme`

## Optional CMS/Admin (Phase 3)
- Decap CMS for Git‑based editing: editor UI hosted under `/admin`
- Alternatively Sanity/Contentful with webhooks to trigger rebuilds
- Drafts and preview support via protected preview routes

## Search
- Phase 2: Client‑side search using Lunr/Elasticlunr with a prebuilt JSON index
- Optional serverless search endpoint if content grows large

## Comments
- Phase 2: Lightweight, privacy‑friendly options: Giscus (GitHub Discussions) or `utterances`
- Serverless moderation only if required

## Analytics
- Privacy‑first analytics (Plausible/Umami); defer script, respect DNT

## Internationalization
- Phase 2: Structured locales with per‑locale routes and `hreflang` tags

## Security & Privacy
- CSP, no inline scripts except hashed; sanitize markdown if accepting user content
- No secrets stored client‑side; environment variables only for optional CMS/webhooks

## Deployment
- Target path: `c:\Users\hanss\Documents\AHE\blog`
- Static deploy to CDN; configure cache headers; set redirects if needed

## Milestones
- Phase 1: Bootstrap Astro app; content collections; core pages; pagination; SEO baseline; RSS/sitemap; robots; initial deploy
- Phase 2: Taxonomy pages; author profiles; search; comments; OG image generation; performance tuning
- Phase 3: CMS/admin integration; drafts & preview; webhook builds; role‑based access
- Phase 4: i18n; advanced schemas; A/B testing of titles/descriptions; editorial workflow improvements

## Verification
- Lighthouse: 95+ on Performance, Accessibility, Best Practices, SEO
- Validate structured data with Rich Results Test
- Check Core Web Vitals via Web Vitals script or CDN analytics

If you confirm this plan, I will initialize the project structure and implement Phase 1.