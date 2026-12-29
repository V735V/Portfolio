// 4. It fits every screen
import { test, expect, pages } from './site.js';

const sizes = [[320, 640], [360, 740], [390, 844], [430, 932], [768, 1024], [1024, 768], [1440, 900]];

for (const [width, height] of sizes) {
  test(`${width} pixels wide: nothing sticks out sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const tooWide = [];
    for (const language of ['en', 'de']) for (const hash of pages) {
      await page.goto(`/?lang=${language}&page=${pages.indexOf(hash)}${hash}`);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 0) tooWide.push(`${language} ${hash || 'first page'}: ${over}px`);
    }
    expect(tooWide).toEqual([]);
  });

  test(`${width} pixels wide: the things in the header do not touch`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const language of ['en', 'de']) {
      await page.goto('/?lang=' + language);
      await page.evaluate(() => document.fonts.ready);
      const gaps = await page.evaluate(() => {
        const box = e => e.getBoundingClientRect(), lines = [...document.querySelectorAll('nav a path')].map(box);
        const row = [box(document.querySelector('header>a svg')), box(document.querySelector('#lang svg')), ...lines];
        return row.slice(1).map((b, i) => Math.round(b.left - row[i].right));
      });
      expect(gaps, 'space between house, signpost and the three menu lines, ' + language).toHaveLength(4);
      expect(Math.min(...gaps), `spaces in ${language}: ${gaps}`).toBeGreaterThan(0);
    }
  });
}
