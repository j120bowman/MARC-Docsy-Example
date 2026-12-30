import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Validates the generated site (public/). Assumes the site has been built
// (`npm run build`); in the `test-only` chain, `check:links` builds first.

const publicDir = fileURLToPath(new URL('../public', import.meta.url));
const read = (relPath) => readFileSync(join(publicDir, relPath), 'utf8');

test('main pages are built', () => {
  for (const page of [
    '',
    'about',
    'about/bylaws',
    'about/standards',
    'about/procedures',
    'about/resolutions',
    'about/volunteers',
    'blog',
    'blog/meeting-minutes',
    'coordination',
    'coordination/faq',
    'coordination/request',
    'coordination/band-plan',
    'coordination/band-plan/10-m',
  ]) {
    assert.ok(
      existsSync(join(publicDir, page, 'index.html')),
      `/${page} is built`,
    );
  }
});

test('workers.dev responses ask search engines not to index', () => {
  assert.match(
    read('_headers'),
    /^https:\/\/:worker\.jsblome\.workers\.dev\/\*\r?\n\s+X-Robots-Tag: noindex, nofollow$/m,
  );
  // Crawlers must be able to fetch pages to see the header.
  assert.doesNotMatch(read('robots.txt'), /^Disallow:\s*\/\s*$/m);
});

test('aliases are written as redirects', () => {
  assert.match(read('_redirects'), /^\/docs\/ \/coordination\/ 301$/m);
});

test('Docsy sample material is gone', () => {
  const leftovers =
    /docsy\.dev|github\.com\/docsy|Docsy Authors|Docsy example|example\.org|policies\.google\.com|USERNAME\/REPOSITORY|td-page-meta__edit/i;
  const pages = globSync('**/*.html', { cwd: publicDir });
  assert.ok(pages.length > 0, 'site has HTML pages');
  for (const page of pages) {
    assert.equal(read(page).match(leftovers)?.[0], undefined, page);
  }
});
