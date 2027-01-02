// What every test shares. Texts and projects are read from content.js,
// so changing them there does not break the tests.
import { readFileSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';

const source = readFileSync(new URL('../content.js', import.meta.url), 'utf8');
export const SITE = new Function(source + '\nreturn SITE;')();

export const details = [...SITE.projects, ...SITE.work, ...SITE.studies];
export const pages = ['', ...details.map(p => '#' + p.id), '#resume', '#privacy', '#dresden', '#time'];

// Every test also fails if the page has a script error, misses a file or asks another website for something.
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const problems = [];
    page.on('pageerror', e => problems.push('script error: ' + e.message));
    page.on('request', r => {
      if (/^https?:/.test(r.url()) && !r.url().startsWith(baseURL)) problems.push('asked another website: ' + r.url());
    });
    page.on('response', r => {
      if (r.status() >= 400) problems.push(`missing file (${r.status()}): ${r.url()}`);
    });
    await use(page);
    expect(problems, 'problems on the page').toEqual([]);
  }
});
export { expect };
