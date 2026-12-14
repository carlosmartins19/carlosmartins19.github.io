import { always, extract } from '@antithesishq/bombadil';
import { actions, registerCustomAction } from '@antithesishq/bombadil/browser';
export { noHttpErrorCodes, noUncaughtExceptions, noUnhandledPromiseRejections, noConsoleErrors } from '@antithesishq/bombadil/browser/defaults/properties';
export { scroll, reload } from '@antithesishq/bombadil/browser/defaults/actions';
const page = extract(({ document, window }) => ({
  path: window.location.pathname,
  readAction: window.location.pathname !== '/blog/' || Boolean(document.querySelector('.post-card .post-read')),
  noOverflow: document.documentElement.scrollWidth <= window.innerWidth,
  titleCount: document.querySelectorAll('h1').length,
  title: document.querySelector('h1')?.textContent.trim(),
  main: Boolean(document.querySelector('main')),
  activeBlog: Boolean(document.querySelector('nav a[href="/blog/"][aria-current="page"]')),
  article: window.location.pathname === '/blog/' || Boolean(document.querySelector('.post-content h2')),
  links: [...document.querySelectorAll('main a[href^="/blog/"]')].map((link) => link.getAttribute('href')),
}));
export const readableBlog = always(() => page.current.titleCount === 1 && Boolean(page.current.title) && page.current.main);
export const blogNavigation = always(() => page.current.activeBlog && page.current.path.startsWith('/blog/'));
export const articleHasContent = always(() => page.current.article);
const followBlogLink = registerCustomAction('followBlogLink', (document, _window, href) => {
  document.querySelector(`main a[href="${href}"]`)?.click();
});
export const navigateBlog = actions(() => page.current.links.map((href) => followBlogLink(href)));

export const clearReadingAction = always(() => page.current.readAction);
export const noHorizontalOverflow = always(() => page.current.noOverflow);
