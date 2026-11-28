import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

const requiredHtml = [
  'class="main"',
  'class="container"',
  'class="heading"',
  'Order Summary',
  'class="summary-para"',
  'You can now listen to millions of songs, audiobooks, and podcasts on',
  'class="plan-text"',
  'Annual Plan',
  '$59.99/year',
  'class="change-link"',
  '<a href="#">Change</a>',
  'class="proceed-btn"',
  'Proceed to Payment',
  'class="cancel-order"',
  'Cancel Order',
  'https://www.crio.do/',
  'https://github.com/',
];

for (const fragment of requiredHtml) {
  assert.ok(html.includes(fragment), `Missing required HTML: ${fragment}`);
}

assert.match(css, /\.proceed-btn:hover\s*\{/);
assert.match(css, /\.cancel-order:hover\s*\{/);
assert.match(css, /@media\s*\(max-width:\s*450px\)/);
assert.match(css, /background-image:\s*url\("\.\/assets\/pattern-background-desktop\.svg"\)/);
assert.match(css, /background-image:\s*url\("\.\/assets\/pattern-background-mobile\.svg"\)/);
assert.match(css, /:focus-visible/);

console.log('LOCAL_REQUIREMENTS_CHECK_SUCCESS');
