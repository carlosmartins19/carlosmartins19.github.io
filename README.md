# carlosmartins19.github.io
## Run locally

Use Node.js 20 or newer and Python 3.

```sh
npm ci
npm run build
npm run dev
```

Open http://127.0.0.1:4173. The site remains static HTML, CSS and JavaScript. Commit generated `blog/` pages and the homepage with your changes so GitHub Pages can serve them without a build step.

## Add an article

Create `posts/your-article-slug.md` with this metadata, followed by Markdown:

```md
---
title: Your article title
date: 2026-12-13
category: Engineering
excerpt: A short description for the article list and search engines.
---
Your opening paragraph.

## Your first section

Your article content.
```

Use a lowercase, hyphen-separated filename and an ISO date. Run `npm run build` after editing posts or the shared header, footer or head in `index.html`. The build updates the homepage preview, blog list and article pages. Articles sort newest first; the homepage shows the latest three. Reading time is estimated at 200 words per minute. Markdown is trusted repository content: review HTML and links before publication. When removing or renaming an article, also remove its old generated directory from `blog/`.

## Validate changes

```sh
npm run check
npm run build
npx playwright install chromium
npm test
npm audit
```

Playwright covers the portfolio → list → article → list → portfolio journey at 320, 768, 1024 and 1440 pixels, browser errors and reading without JavaScript. Additional checks require the reading action to fit the initial 700px-high viewport at 320, 768 and 1440 pixels, support keyboard navigation and keep the blog navigation available while reading. Screenshots are saved in ignored `artifacts/`.

With the local server running in another terminal, run the bounded Bombadil check:

```sh
npm run test:bombadil
```

The script uses Bombadil 0.8.1, a one-minute limit, headless Chrome and `--exit-on-violation`. It writes `artifacts/blog-smoke.trace`. Exploration is restricted to `http://127.0.0.1:4173/blog/*`, with generators for blog links, scroll and reload only. It checks HTTP errors, uncaught exceptions, unhandled rejections, console errors, one nonempty page heading, main content, active blog navigation article content, an explicit reading action and no horizontal overflow. No expected error responses are suppressed. This static local environment needs no accounts or fixtures. A bounded run is not exhaustive proof.

Inspect a trace after a violation:

```sh
npx bombadil browser inspect artifacts/blog-smoke.trace
```

## Check blog usability on mobile

With the local server running, use this scoped command:

```sh
mkdir -p artifacts
./node_modules/.bin/bombadil browser test http://127.0.0.1:4173/blog/ tests/blog.bombadil.js --headless --width 390 --height 844 --time-limit 1m --exit-on-violation --allow-url 'http://127.0.0.1:4173/blog/*' --output-path artifacts/blog-usability.trace
```

Use a new trace filename for each run. The trace parent must exist. Screenshots of the compact article list are in `artifacts/blog-improved-320.png`, `artifacts/blog-improved-768.png` and `artifacts/blog-improved-1440.png` after `npm test`.

## Update the social sharing image

Edit `scripts/generate-social-image.mjs`, then run `npm run build:social-image` with Playwright Chromium installed. The generator needs internet access to load the site's Google Fonts. Commit `assets/blog-social.png` with the change. The normal blog build reuses this image without requiring a browser or downloading fonts.

Run `npm run build` to update the Open Graph and Twitter metadata on the blog and article pages. After publishing, use [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh LinkedIn's cached preview, then paste the URL into a new post draft.
