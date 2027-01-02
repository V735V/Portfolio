// 1. Nothing is broken
import { test, expect, SITE, details } from './site.js';

test('the first page shows the room and the welcome', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#room')).toBeVisible();
  await expect(page.locator('#welcome')).toHaveText(SITE.welcome);
  await expect(page).toHaveTitle(SITE.name);
});

for (const p of details) {
  const name = p.name || p.title;
  test(`the page "${name}" opens`, async ({ page }) => {
    await page.goto('/#' + p.id);
    await expect(page.locator('#project h1')).toHaveText(name);
    await expect(page).toHaveTitle(`${name} | ${SITE.name}`);
    await expect(page.locator('#main')).toBeHidden();
  });
}

test('the resume opens and can be downloaded', async ({ page, request }) => {
  await page.goto('/#resume');
  const picture = page.locator('.sheet img').first();
  await expect.poll(() => picture.evaluate(i => i.naturalWidth)).toBeGreaterThan(0);
  const file = await request.get('/' + (await page.locator('a[download]').getAttribute('href')));
  expect(file.ok()).toBe(true);
  expect((await file.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('every link inside the site leads somewhere', async ({ page }) => {
  await page.goto('/');
  const known = await page.evaluate(() => [...document.querySelectorAll('[id]')].map(e => '#' + e.id));
  known.push('#resume', '#privacy', '#dresden', '#time', ...details.map(p => '#' + p.id));
  const answers = SITE.cat.answers.flatMap(r => r.links || []).map(([, to]) => to);
  const links = new Set(answers);
  for (const hash of ['', ...details.map(p => '#' + p.id), '#resume', '#privacy']) {
    await page.goto('/' + hash);
    for (const to of await page.locator('a[href^="#"]').evaluateAll(all => all.map(a => a.getAttribute('href'))))
      links.add(to);
  }
  expect(links.size).toBeGreaterThan(5);
  expect([...links].filter(to => !known.includes(to))).toEqual([]);
});

test('the browser back button returns to the room', async ({ page }) => {
  await page.goto('/');
  await page.locator('#cards a').first().click();
  await expect(page.locator('#project h1')).toBeVisible();
  await page.goBack();
  await expect(page.locator('#main')).toBeVisible();
  await expect(page.locator('#project')).toBeHidden();
});

test('a project shows its steps in the right order', async ({ page }) => {
  for (const p of [...SITE.projects, ...SITE.work].filter(p => p.steps)) {
    await page.goto('/#' + p.id);
    await expect(page.locator('#project .flow li')).toHaveText(p.steps);
  }
});
