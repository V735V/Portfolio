// 5. What the privacy page promises, and accessibility
import AxeBuilder from '@axe-core/playwright';
import { test, expect, pages } from './site.js';

test('no cookies, and only the lights and the language are remembered', async ({ page, context }) => {
  await page.goto('/');
  await page.locator('.lamp').click();
  await page.locator('#lang').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  for (const hash of pages) await page.goto('/' + hash);
  expect(await context.cookies()).toEqual([]);
  expect((await page.evaluate(() => Object.keys(localStorage))).sort()).toEqual(['lang', 'lights']);
  expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
});

test('the room works with only a keyboard', async ({ page }) => {
  await page.goto('/');
  await page.locator('.lamp').press('Enter');
  await expect(page.locator('html')).toHaveClass(/night/);
  await page.locator('#window').press('Enter');
  await expect(page.locator('#inside')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#view')).toBeHidden();
  await expect(page.locator('#window')).toBeFocused();
  await page.locator('#watch').press('Enter');
  await expect(page.locator('#dial')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#dial')).toBeHidden();
});

for (const [lights, language] of [['on', 'en'], ['off', 'en'], ['on', 'de']]) {
  test(`no accessibility problems with the lights ${lights}, ${language}`, async ({ page }) => {
    await page.addInitScript(l => { if (l === 'off') localStorage.setItem('lights', 'off'); }, lights);
    const found = [];
    for (const hash of ['', pages[1], '#resume', '#privacy']) {
      await page.goto(`/?lang=${language}&page=${pages.indexOf(hash)}${hash}`);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      // the z z above the sleeping cat is a drawing, not a word somebody would say to click her
      const asleep = (v, n) => v.id === 'label-content-name-mismatch' && n.html.includes('data-pose="nap"');
      for (const v of violations) for (const n of v.nodes) if (!asleep(v, n)) found.push(`${hash || 'first page'}: ${v.id} at ${n.target}`);
    }
    expect(found).toEqual([]);
  });
}

test('the paper note is accessible, with the lights on and off', async ({ page }) => {
  for (const lights of ['on', 'off']) {
    await page.goto('/');
    await page.evaluate(l => localStorage.setItem('lights', l), lights);
    await page.reload();
    await page.locator('#hello button').click();
    const { violations } = await new AxeBuilder({ page }).include('#paper').analyze();
    expect(violations.map(v => `${v.id}: ${v.nodes[0].target}`), 'lights ' + lights).toEqual([]);
  }
});
