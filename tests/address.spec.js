// The first page has the plain address, without #home
import { test, expect, details } from './site.js';

const inRoom = async page => {
  await expect(page.locator('#main')).toBeVisible();
  await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBe(0);
};

test('the house leads to the plain address, and back returns', async ({ page }) => {
  await page.goto('/');
  await page.goto('/#' + details[0].id);
  await page.locator('header>a').click();
  await expect(page).toHaveURL(/\/$/);
  await inRoom(page);
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`#${details[0].id}$`));
  await expect(page.locator('#project h1')).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL(/\/$/);
  await inRoom(page);
});

test('clicking the house again does not fill up the back button', async ({ page }) => {
  await page.goto('/');
  await page.goto('/#contact');
  const before = await page.evaluate(() => history.length);
  // on the way down the header hides, so press it with the keyboard
  for (let i = 0; i < 3; i++) await page.locator('header>a').press('Enter');
  await expect(page).toHaveURL(/\/$/);
  await inRoom(page);
  expect(await page.evaluate(() => history.length)).toBe(before + 1);
});

test('old links with #home still work', async ({ page }) => {
  await page.goto('/?lang=de#home');
  await expect(page).toHaveURL(/\/\?lang=de$/);
  await inRoom(page);
});

test('back to the room, from the privacy page, Dresden and the clock', async ({ page }) => {
  await page.goto('/#privacy');
  await page.locator('.backto').click();
  await expect(page).toHaveURL(/\/$/);
  await inRoom(page);
  for (const [thing, close, place] of [
    ['#window', '#inside', /#dresden$/],
    ['#watch', '#shut', /#time$/]
  ]) {
    await page.locator(thing).click();
    await expect(page).toHaveURL(place);
    await page.locator(close).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('#room')).toBeVisible();
    await page.goBack();
    await expect(page.locator(close)).toBeVisible();
    await page.goForward();
    await expect(page.locator(close)).toBeHidden();
  }
});
