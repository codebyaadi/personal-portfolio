# codebyaadi.com

[![Live on Netlify](https://img.shields.io/badge/Live%20on-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://codebyaadi.com)

My personal portfolio: selected work, experience, a short about, and how to reach me.
The design rules are in [STYLEGUIDE.md](STYLEGUIDE.md).

🌐 **[codebyaadi.com](https://codebyaadi.com)**

## Stack

- **Framework** — [Next.js 16](https://nextjs.org/) (App Router, Turbopack), React 19
- **Styling** — [Tailwind CSS v4](https://tailwindcss.com/); light and dark themes from
  one set of tokens in `src/app/globals.css`
- **Type** — Sora
- **Icons** — [Hugeicons](https://hugeicons.com/) (free set), re-exported from `src/components/icons.tsx`
- **Analytics** — Umami (loaded only when `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set)
- **Hosting** — Netlify, continuous deploy from `main`

## SEO & GEO

- Per-page metadata, canonicals, `profile` Open Graph, generated OG/Twitter
  images (`next/og`), a web manifest, and generated favicons.
- **JSON-LD** — `Person` + `WebSite` + `ProfilePage` + project `ItemList`
  on the home page; `Blog` + `BreadcrumbList` on `/blog`
  (`src/lib/structured-data.ts`).
- `robots.txt` explicitly welcomes answer-engine crawlers (GPTBot, ClaudeBot,
  PerplexityBot, Google-Extended, …); `/llms.txt`
  (built from the site's own content) gives them a concise,
  linkable summary of who Aditya is and what he's built.
- Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in the environment to add the
  Search Console verification meta tag.

## Develop

```bash
bun install
bun run dev        # http://localhost:3000
bun run typecheck
bun run build      # production build
bun run lint       # oxlint
bun run format     # oxfmt; format:check only reports
```

## Structure

- `src/app` — routes, metadata, generated OG image, blog
- `src/components/site` — page sections (hero, projects, experience, about, contact)
- `src/components` — shared UI (buttons, links, icons, theme toggle)
- `src/constants` — all site content as plain data modules

## Writing a post

Add a Markdown file to `src/content/blog` and deploy. The file name becomes the
address: `my-post.md` is `/blog/my-post`. Start it like this:

```md
---
title: My post
description: One sentence that sums it up.
date: 2026-12-24
medium: https://medium.com/@codebyaadi/my-post-abc123
---
```

`medium` is optional. Set it when the post is on Medium too, and the Medium copy
is left out of the list here. Images are PNG files in `public/blog/my-post`.
Everything else on Medium still appears in the list by itself.

## Accessibility

Built to WCAG 2.2 AA, with AAA text contrast. Semantic landmarks, one `<h1>`,
visible focus rings, a skip link, and full keyboard support. Only the theme toggle animates. Details are in
[STYLEGUIDE.md](STYLEGUIDE.md).
