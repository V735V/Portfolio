// 2. People can reach Hassan
// The addresses are written here a second time on purpose: a typing mistake in content.js should fail.
import { test, expect } from './site.js';

test('mail, LinkedIn and GitHub have the right address', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#links a', { hasText: 'mail' })).toHaveAttribute(
    'href',
    /^mailto:hassannaawz@gmail\.com\?subject=./
  );
  await expect(page.locator('#links a', { hasText: 'linkedin' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/hassannaawz'
  );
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
