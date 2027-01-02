// 3. The special things in the room work
import { test, expect, SITE } from './site.js';

test('the lamp switches to dark mode and the site remembers it', async ({ page }) => {
  await page.goto('/');
  const lamp = page.locator('.lamp'),
    paper = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const light = await paper();
  await lamp.click();
  await expect(lamp).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(paper).not.toBe(light);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/night/);
  await lamp.click();
  await expect.poll(paper).toBe(light);
});

test('the signpost switches to German and back, and the site remembers it', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html'),
    sign = page.locator('#lang'),
    welcome = page.locator('#welcome');
  await expect(sign.locator('text')).toHaveText('de');
  await sign.click();
  await expect(html).toHaveAttribute('lang', 'de');
  await expect(sign.locator('text')).toHaveText('en');
  await expect(welcome).not.toHaveText(SITE.welcome);
  await page.reload();
  await expect(html).toHaveAttribute('lang', 'de');
  await sign.click();
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(welcome).toHaveText(SITE.welcome);
});

test('?lang=de opens German', async ({ page }) => {
  await page.goto('/?lang=de');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('the window opens Dresden and closes again', async ({ page }) => {
  await page.goto('/');
  await page.locator('#window').click();
  await expect(page.locator('#city')).toBeVisible();
  await expect(page).toHaveURL(/#dresden$/);
  await page.locator('#inside').click();
  await expect(page.locator('#view')).toBeHidden();
  await expect(page.locator('#room')).toBeVisible();
});

test('the clock shows the time in Dresden, in summer and in winter', async ({ page }) => {
  await page.clock.setFixedTime('2026-07-01T10:05:00Z');
  await page.goto('/');
  await page.locator('#watch').click();
  await expect(page.locator('#clock')).toHaveText('12:05');
  await page.locator('#shut').click();
  await expect(page.locator('#dial')).toBeHidden();
  await page.clock.setFixedTime('2026-12-01T10:05:00Z');
  await page.goto('/?winter#time');
  await expect(page.locator('#clock')).toHaveText('11:05');
});

test('Yoruichi wakes up and answers', async ({ page }) => {
  await page.goto('/');
  await page.locator('#home .kitty').click();
  await expect(page.locator('#chat')).toBeVisible();
  const project = SITE.projects[0];
  await page.locator('#say').fill(project.title);
  await page.locator('#say').press('Enter');
  await expect(page.locator(`#talk a[href="#${project.id}"]`)).not.toHaveCount(0);
  await page.locator('#say').fill('qwertz asdf');
  await page.locator('#say').press('Enter');
  await expect(page.locator('#talk .me').last()).toHaveText('qwertz asdf');
  await expect(page.locator('#talk .cat').last()).not.toHaveText('…');
  await expect(page.locator('#talk .cat').last().locator('a')).toHaveAttribute('href', '#contact');
  await page.locator('#shoo').click();
  await expect(page.locator('#chat')).toBeHidden();
});

test('the terminal answers', async ({ page }) => {
  await page.goto('/');
  const out = page.locator('#out'),
    type = async t => {
      await page.locator('#cmd').fill(t);
      await page.locator('#cmd').press('Enter');
    };
  await type('ls projects');
  for (const p of SITE.projects) await expect(out).toContainText(p.title);
  await type('make me a sandwich');
  await expect(out).toContainText('command not found');
  await type('clear');
  await expect(out).toBeEmpty();
  await type('open ' + SITE.projects[0].id);
  await expect(page.locator('#project h1')).toHaveText(SITE.projects[0].name || SITE.projects[0].title);
});

test('the kettle fills the cup, and the cup can be emptied', async ({ page }) => {
  await page.goto('/');
  const tea = page.locator('#tea'),
    kettle = page.locator('#kettle');
  for (let cup = 1; cup <= 3; cup++) {
    const before = await page.locator('#teaLine').textContent();
    await kettle.press('Enter');
    await expect(page.locator('#teaLine')).not.toHaveText(before);
    // the kettle has to be back before it can pour again
    await expect.poll(() => kettle.evaluate(k => k.style.transform)).toContain('rotate(0deg)');
  }
  await expect(tea).toHaveClass(/full/);
  await page.locator('#cup').press('Enter');
  await expect(tea).not.toHaveClass(/full/);
});

test('the cat has her big sad eyes next to the tea', async ({ page }) => {
  await page.goto('/#contact');
  const cat = page.locator('#contact .held.sad');
  await expect(cat.locator('.glint')).toHaveCount(2);
  await expect(cat.locator('.eyes')).toHaveCount(0);
});
