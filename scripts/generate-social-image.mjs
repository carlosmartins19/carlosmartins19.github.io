import { chromium } from '@playwright/test';

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html lang="en"><head>
    <meta charset="utf-8">
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Manrope:wght@700;800&display=swap" rel="stylesheet">
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; width: 1200px; height: 630px; background: #f4f6f1; color: #12282d; font-family: 'DM Sans', sans-serif; padding: 56px 64px; display: flex; flex-direction: column; }
      header { display: flex; align-items: center; justify-content: space-between; padding-bottom: 28px; border-bottom: 1px solid #cdd5cf; }
      .brand { font: 800 36px/1 'Manrope', sans-serif; letter-spacing: -2px; }
      .brand span { color: #006f63; }
      .author { font-size: 20px; font-weight: 500; }
      main { flex: 1; display: flex; flex-direction: column; justify-content: center; }
      .label { font-size: 14px; letter-spacing: 3px; text-transform: uppercase; color: #006f63; font-weight: 700; margin: 0 0 18px; }
      h1 { font: 800 68px/1.12 'Manrope', sans-serif; letter-spacing: -3px; margin: 0; }
      h1 span { color: #006f63; }
      .description { font-size: 24px; color: #617377; margin: 22px 0 0; }
      footer { border-top: 1px solid #cdd5cf; padding-top: 24px; display: flex; justify-content: space-between; align-items: center; font-size: 18px; }
      .read { color: #006f63; font-weight: 700; }
    </style></head><body>
    <header><div class="brand">CM<span>.</span></div><div class="author">Carlos Martins</div></header>
    <main><p class="label">The blog</p><h1>Software engineering<br>in the <span>age of AI.</span></h1><p class="description">Notes on frontend, engineering principles and building better products.</p></main>
    <footer><span>carlosmartins19.github.io/blog</span><span class="read">Read the articles →</span></footer>
    </body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    if (!document.fonts.check('800 68px Manrope')) throw new Error('Manrope font failed to load');
  });
  await page.screenshot({ path: 'assets/blog-social.png' });
  console.log('Generated assets/blog-social.png (1200 × 630).');
} finally {
  await browser.close();
}
