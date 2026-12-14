import { test, expect } from '@playwright/test';

for (const width of [320, 768, 1024, 1440]) {
  test(`blog reading journey at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await page.getByRole('navigation').getByRole('link', { name: 'Blog', exact: true }).click();
    await expect(page).toHaveURL(/\/blog\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blog.');
    await page.getByRole('link', { name: 'Read article: Frontend engineering in the age of AI', exact: true }).click();
    await expect(page).toHaveURL(/\/blog\/frontend-in-the-age-of-ai\/$/);
    await expect(page.getByRole('heading', { name: 'The work starts before the prompt' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Blog' })).toHaveAttribute('aria-current', 'page');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: `artifacts/article-${width}.png`, fullPage: true });
    await page.getByRole('link', { name: 'All articles', exact: true }).click();
    await page.screenshot({ path: `artifacts/blog-${width}.png`, fullPage: true });
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Portfolio', exact: true }).click();
    await expect(page).toHaveURL('http://127.0.0.1:4173/');
    expect(errors).toEqual([]);
  });
}

test('articles remain readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/blog/frontend-in-the-age-of-ai/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.post-content')).toBeVisible();
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Blog', exact: true }).click();
  await expect(page).toHaveURL(/\/blog\/$/);
  await context.close();
});

for (const width of [320, 768, 1440]) {
  test(`first article can be discovered without scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/blog/');
    const read = page.getByRole('link', { name: /Read article:/ }).first();
    await expect(read).toBeVisible();
    const button = read.locator('.post-read');
    const bounds = await button.boundingBox();
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.y + bounds.height, 'Keep the Read article action in the initial viewport').toBeLessThanOrEqual(700);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Carlos Martins, home' })).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(read).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('.post-content')).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Blog', exact: true })).toBeInViewport();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Blog', exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `artifacts/blog-improved-${width}.png`, fullPage: true });
  });
}

test('both articles remain listed and readable', async ({ page }) => {
  const articles = [
    ['Frontend engineering in the age of AI', 'frontend-in-the-age-of-ai'],
    ['Engineering principles matter more in the AI era', 'engineering-principles-in-the-ai-era'],
  ];
  for (const [title, slug] of articles) {
    await page.goto('/blog/');
    await page.getByRole('link', { name: `Read article: ${title}`, exact: true }).click();
    await expect(page).toHaveURL(`http://127.0.0.1:4173/blog/${slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(page.locator('.post-content')).toBeVisible();
    await page.goto('/');
    await expect(page.getByRole('link', { name: `Read article: ${title}`, exact: true })).toBeVisible();
  }
});
