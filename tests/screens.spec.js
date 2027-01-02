// 4. It fits every screen
import { test, expect, pages } from './site.js';

const sizes = [
  [320, 640],
  [360, 740],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1440, 900]
];

for (const [width, height] of sizes) {
  test(`${width} pixels wide: nothing sticks out sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const tooWide = [];
    for (const language of ['en', 'de'])
      for (const hash of pages) {
        await page.goto(`/?lang=${language}&page=${pages.indexOf(hash)}${hash}`);
        const over = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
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
        const box = e => e.getBoundingClientRect(),
          lines = [...document.querySelectorAll('nav a path')].map(box);
        const row = [box(document.querySelector('header>a svg')), box(document.querySelector('#lang svg')), ...lines];
        return row.slice(1).map((b, i) => Math.round(b.left - row[i].right));
      });
      expect(gaps, 'space between house, signpost and the three menu lines, ' + language).toHaveLength(4);
      expect(Math.min(...gaps), `spaces in ${language}: ${gaps}`).toBeGreaterThan(0);
    }
  });
}

for (const [width, height] of [
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080]
]) {
  test(`${width} pixels wide: the computer is wider than its buttons and fits on one page`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const size = await page.evaluate(() => {
      const keys = [...document.querySelectorAll('#keys button')].map(b => b.getBoundingClientRect());
      return {
        computer: document.querySelector('#crt').getBoundingClientRect().width,
        height: document.querySelector('#crt').offsetHeight,
        buttons: keys.at(-1).right - keys[0].left,
        section: document.querySelector('#terminal').offsetHeight
      };
    });
    expect(size.computer).toBeGreaterThan(size.buttons);
    expect(size.section).toBeLessThanOrEqual(height);
    // the shape of a monitor, not a banner
    expect(size.computer / size.height).toBeGreaterThan(1.4);
    expect(size.computer / size.height).toBeLessThan(1.8);
  });
}

for (const width of [320, 375, 768, 1366]) {
  test(`${width} pixels wide: the kettle does not touch the title while it pours`, async ({ page }) => {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#kettle').press('Enter');
    await expect(page.locator('#tea')).toHaveClass(/pouring/);
    // the highest point of the drawn lines, turned with the kettle
    const gap = await page.evaluate(async () => {
      const kettle = document.querySelector('#kettle'),
        title = document.createRange();
      title.selectNodeContents(document.querySelector('#teaLine'));
      await Promise.all(kettle.getAnimations().map(a => a.finished));
      let top = Infinity;
      for (const p of kettle.querySelectorAll('path')) {
        const m = p.getScreenCTM(),
          edge = ((parseFloat(getComputedStyle(p).strokeWidth) || 0) / 2) * Math.hypot(m.a, m.b);
        for (let i = 0; i <= 60; i++)
          top = Math.min(top, p.getPointAtLength((p.getTotalLength() * i) / 60).matrixTransform(m).y - edge);
      }
      return top - title.getBoundingClientRect().bottom;
    });
    expect(gap).toBeGreaterThan(4);
  });
}

for (const [width, height] of [
  [320, 640],
  [375, 780],
  [430, 932],
  [768, 1024],
  [901, 700],
  [1280, 600],
  [1280, 720],
  [1366, 650],
  [1366, 768],
  [1440, 780],
  [1920, 1080]
]) {
  test(`${width} by ${height} pixels: the cat does not cover the title above the computer`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const lang of ['en', 'de']) {
      await page.goto('/?lang=' + lang);
      await page.evaluate(() => document.fonts.ready);
      // she is beside the title or below it, also when she lifts her head (6 pixels)
      await expect
        .poll(
          () =>
            page.evaluate(() => {
              const words = document.createRange();
              words.selectNodeContents(document.querySelector('#terminal h2'));
              const title = words.getBoundingClientRect(),
                cat = document.querySelector('#terminal .kitty').getBoundingClientRect();
              return Math.max(cat.left - title.right, cat.top - 6 - title.bottom);
            }),
          { message: lang }
        )
        .toBeGreaterThanOrEqual(0);
    }
  });
}
