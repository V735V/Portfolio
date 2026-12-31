// 2. People can reach Hassan
// The addresses are written here a second time on purpose: a typing mistake in content.js should fail.
import { test, expect, SITE } from './site.js';

test('mail, LinkedIn and GitHub have the right address', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#links a', { hasText: 'mail' })).toHaveAttribute('href', /^mailto:hassannaawz@gmail\.com\?subject=./);
  await expect(page.locator('#links a', { hasText: 'linkedin' })).toHaveAttribute('href', 'https://www.linkedin.com/in/hassannaawz');
  await expect(page.locator('#links a', { hasText: 'github' })).toHaveAttribute('href', 'https://github.com/V735V');
  await expect(page.locator('#links a', { hasText: 'resume' })).toHaveAttribute('href', '#resume');
});

test('the mail link on the privacy page is the same as the one in contact', async ({ page }) => {
  await page.goto('/');
  const mail = await page.locator('#links a[href^="mailto:"]').getAttribute('href');
  await page.locator('#foot a[href="#privacy"]').click();
  const links = page.locator('.legal a[href^="mailto:"]');
  await expect(links).not.toHaveCount(0);
  for (const link of await links.all()) await expect(link).toHaveAttribute('href', mail);
});

for (const [name, opener] of [['the paper on the table', '#leaf'], ['the words in the text', '#hello span']]) {
  test(`a note can be written with ${name}, and goes into a mail`, async ({ page }) => {
    await page.goto('/');
    await page.locator(opener).click();
    await expect(page.locator('#words')).toBeFocused();
    await page.locator('#words').fill('Hi & hello?\nI like the cat = a lot');
    const href = await page.locator('#post').getAttribute('href');
    expect(href).toMatch(/^mailto:hassannaawz@gmail\.com\?subject=./);
    expect(new URLSearchParams(href.split('?').slice(1).join('?')).get('body')).toBe('Hi & hello?\r\nI like the cat = a lot');
    await page.keyboard.press('Escape');
    await expect(page.locator('#paper')).toBeHidden();
    await expect(page.locator(opener)).toBeFocused();
    // what was written is still there, but only until the page is closed
    await page.locator(opener).press('Enter');
    await expect(page.locator('#words')).toHaveValue(/I like the cat/);
    await page.locator('#later').click();
    await page.reload();
    await expect(page.locator('#words')).toHaveValue('');
  });
}

test('the note is German too, with the German subject', async ({ page }) => {
  await page.goto('/?lang=de');
  await expect(page.locator('#hello')).toHaveText('Das war das ganze Zimmer. Wenn du eine Nachricht dalässt, sorgt die Katze dafür, dass ich sie lese.');
  await page.locator('#hello span').click();
  await expect(page.locator('#forme')).toHaveText('eine nachricht für hassan');
  await expect(page.locator('#post')).toHaveText('in eine mail legen');
  await expect(page.locator('#post')).toHaveAttribute('href', /subject=Hallo/);
  await page.locator('#later').click();
  await page.locator('#lang').click();
  await expect(page.locator('#hello')).toHaveText(SITE.contact.replace(/[[\]]/g, ''));
  await page.locator('#hello span').click();
  await expect(page.locator('#post')).toHaveText('put it in a mail');
  await expect(page.locator('#post')).toHaveAttribute('href', /subject=Hello/);
});

test('the comma after "leave a note" stays on the same line', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 375, 430, 768, 1366]) {
    await page.setViewportSize({ width, height: 780 });
    const [link, comma] = await page.evaluate(() => {
      const link = document.querySelector('#hello span'), after = document.createRange();
      after.setStart(link.nextSibling, 0); after.setEnd(link.nextSibling, 1);
      return [[...link.getClientRects()].at(-1).bottom, after.getBoundingClientRect().bottom];
    });
    expect(Math.abs(link - comma), `${width} pixels wide`).toBeLessThan(6);
  }
});
