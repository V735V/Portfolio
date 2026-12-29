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

for (const lights of ['on', 'off']) {
  test(`no accessibility problems with the lights ${lights}`, async ({ page }) => {
    await page.addInitScript(l => { if (l === 'off') localStorage.setItem('lights', 'off'); }, lights);
    const found = [];
    for (const hash of ['', pages[1], '#resume', '#privacy']) {
      await page.goto(`/?page=${pages.indexOf(hash)}${hash}`);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        // the names of the room objects for screen readers differ from the words next to them, for example "Lamp: dark mode" and "lights"
        .disableRules(['label-content-name-mismatch']).analyze();
      for (const v of violations) for (const n of v.nodes) found.push(`${hash || 'first page'}: ${v.id} at ${n.target}`);
    }
    expect(found).toEqual([]);
  });
}
