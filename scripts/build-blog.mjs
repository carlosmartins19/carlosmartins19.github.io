import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { marked } from 'marked';

const escape = (text) => text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const home = await readFile('index.html', 'utf8');
const head = home.slice(home.indexOf('<head>'), home.indexOf('</head>') + 7);
const header = `<header class="site-header blog-header">
  <a class="brand" href="/" aria-label="Carlos Martins, home">CM<span>.</span></a>
  <nav aria-label="Main navigation"><a href="/">Portfolio</a><a href="/blog/" aria-current="page">Blog</a></nav>
</header>`;
const footer = home.slice(home.indexOf('<footer'), home.indexOf('</footer>') + 9);
const posts = [];
for (const file of (await readdir('posts')).filter((name) => name.endsWith('.md'))) {
  const source = await readFile(`posts/${file}`, 'utf8');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing metadata: ${file}`);
  const metadata = Object.fromEntries(match[1].split('\n').map((line) => {
    const colon = line.indexOf(':');
    if (colon < 1) throw new Error(`Invalid metadata: ${file}`);
    return [line.slice(0, colon), line.slice(colon + 1).trim()];
  }));
  for (const key of ['title', 'date', 'category', 'excerpt']) {
    if (!metadata[key]) throw new Error(`Missing ${key}: ${file}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(metadata.date) || Number.isNaN(Date.parse(metadata.date))) throw new Error(`Invalid date: ${file}`);
  const slug = file.slice(0, -3);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid slug: ${file}`);
  posts.push({ ...metadata, slug, body: match[2], minutes: Math.max(1, Math.ceil(match[2].split(/\s+/).length / 200)) });
}
posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
const date = (post) => `<time datetime="${post.date}">${new Date(`${post.date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time>`;
const row = (post) => `<article class="post-row">
  <a class="post-card" href="/blog/${post.slug}/" aria-label="Read article: ${escape(post.title)}">
    <div class="post-meta"><span class="post-category">${escape(post.category)}</span>${date(post)}<span>${post.minutes} min read</span></div>
    <h3>${escape(post.title)}</h3>
    <p>${escape(post.excerpt)}</p>
    <span class="post-read">Read article <span aria-hidden="true">→</span></span>
  </a>
</article>`;
function page(title, description, path, content) {
  const pageHead = head.replace(/<title>.*?<\/title>/, `<title>${escape(title)} — Carlos Martins</title>`)
    .replace(/<meta name="description"[^>]+>/, `<meta name="description" content="${escape(description)}" />`)
    .replace(/<meta property="og:title"[^>]+>/, `<meta property="og:title" content="${escape(title)} — Carlos Martins" />`)
    .replace(/<meta property="og:description"[^>]+>/, `<meta property="og:description" content="${escape(description)}" />`)
    .replace('href="styles.css', 'href="/styles.css').replace('src="script.js', 'src="/script.js')
    .replace(/\s*<\/head>/, `
    <link rel="canonical" href="https://carlosmartins19.github.io${path}" />
    <meta property="og:url" content="https://carlosmartins19.github.io${path}" />
    <meta property="og:type" content="${path === '/blog/' ? 'website' : 'article'}" />
    <meta property="og:site_name" content="Carlos Martins" />
    <meta property="og:image" content="https://carlosmartins19.github.io/assets/blog-social.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Carlos Martins' blog: Software engineering in the age of AI" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(title)} — Carlos Martins" />
    <meta name="twitter:description" content="${escape(description)}" />
    <meta name="twitter:image" content="https://carlosmartins19.github.io/assets/blog-social.png" />
    <meta name="twitter:image:alt" content="Carlos Martins' blog: Software engineering in the age of AI" />
    </head>`);
  return `<!doctype html>\n<html lang="en">${pageHead}<body class="blog-page">${header}<main id="top">${content}</main>${footer}</body></html>\n`;
}
await mkdir('blog', { recursive: true });
await writeFile('blog/index.html', page('Blog', 'Notes on frontend engineering, accessibility and building thoughtful products.', '/blog/', `<section class="blog-intro blog-wrap"><p class="section-kicker">Carlos Martins / Writing</p><h1>Blog<span>.</span></h1><p>Notes on frontend engineering and AI.</p></section><section class="blog-wrap blog-list" aria-labelledby="articles-title"><div class="blog-list-heading"><h2 id="articles-title">Latest articles</h2><span>${posts.length} ${posts.length === 1 ? 'article' : 'articles'}</span></div>${posts.length ? posts.map(row).join('\n') : '<p>No articles yet. Check back soon.</p>'}</section>`));
for (const post of posts) {
  await mkdir(`blog/${post.slug}`, { recursive: true });
  await writeFile(`blog/${post.slug}/index.html`, page(post.title, post.excerpt, `/blog/${post.slug}/`, `<article class="reading-wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/blog/">Blog</a><span aria-hidden="true">/</span><span>Article</span></nav><header class="post-heading"><p class="section-kicker">${escape(post.category)}</p><h1>${escape(post.title)}</h1><p class="post-meta">${date(post)} · ${post.minutes} min read · Carlos Martins</p></header><div class="post-content">${marked.parse(post.body)}</div><a class="button primary post-back" href="/blog/"><span aria-hidden="true">←</span> All articles</a></article>`));
}
const preview = `<section id="blog" class="section wrap blog-preview" aria-labelledby="blog-title"><div class="section-heading"><p class="section-kicker">06 / Blog</p><div><h2 id="blog-title">Notes from <br />behind the interface.</h2><p class="blog-description">Ideas on frontend engineering, accessibility and building thoughtful products.</p><a class="text-link" href="/blog/">Explore the blog <span aria-hidden="true">↗</span></a></div></div>${posts.slice(0, 3).map(row).join('\n')}</section>`;
if (!home.includes('<!-- blog:start -->') || !home.includes('<!-- blog:end -->')) throw new Error('Missing home blog markers');
await writeFile('index.html', home.replace(/<!-- blog:start -->[\s\S]*?<!-- blog:end -->/, `<!-- blog:start -->\n${preview}\n      <!-- blog:end -->`));
console.log(`Built blog with ${posts.length} article(s).`);
