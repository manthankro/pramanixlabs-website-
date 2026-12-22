import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEmail,
  validateNewsletterEmail,
  stepCarouselIndex,
  formatSlideCounter,
  validateBookingForm,
  normalizeAndValidateDomain,
  buildExposurePreview,
  computePlanPrice,
  formatCurrencyUsd,
  createReferenceId,
  resolveNavbarTheme,
  shouldSkipPreloader,
  stepOdometerIndex,
} from './logic';

test('validateEmail accepts valid work emails and rejects malformed input', () => {
  assert.equal(validateEmail('security@pramanixlabs.com'), true);
  assert.equal(validateEmail('lead+ops@company.co.uk'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail('user@domain'), false);
  assert.equal(validateEmail(''), false);
});

test('validateNewsletterEmail validates empty and invalid emails', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('bad@').valid, false);
  assert.equal(validateNewsletterEmail('founder@pramanixlabs.com').valid, true);
});

test('stepCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(stepCarouselIndex(0, 4, 1), 1);
  assert.equal(stepCarouselIndex(3, 4, 1), 0);
  assert.equal(stepCarouselIndex(0, 4, -1), 3);
  assert.equal(formatSlideCounter(0, 4), '01 / 04');
  assert.equal(formatSlideCounter(3, 4), '04 / 04');
});

test('validateBookingForm catches missing fields and passes valid submission', () => {
  const invalid = validateBookingForm({ name: 'A', email: 'bad', company: '' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.company);

  const valid = validateBookingForm({
    name: 'Ananya Mehta',
    email: 'ananya@pramanixlabs.com',
    company: 'PramanixLabs',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('normalizeAndValidateDomain strips protocol, www, and path correctly', () => {
  const stripped = normalizeAndValidateDomain('https://www.Example.COM/login?next=/');
  assert.equal(stripped.valid, true);
  assert.equal(stripped.normalizedDomain, 'example.com');

  assert.equal(normalizeAndValidateDomain('   ').valid, false);
  assert.equal(normalizeAndValidateDomain('not a domain').valid, false);
});

test('buildExposurePreview produces deterministic findings for identical domain', () => {
  const first = buildExposurePreview('meridian.io', 'December 2026');
  const second = buildExposurePreview('meridian.io', 'December 2026');
  assert.deepEqual(first, second);
  assert.equal(first.findings.length, 3);
  assert.ok(first.subdomainsDiscovered >= 14);
});

test('computePlanPrice applies 20% annual discount accurately', () => {
  const annual = computePlanPrice(2500, 'annual');
  assert.equal(annual.displayPrice, 2000);
  assert.equal(annual.savingsPercent, 20);
  assert.equal(formatCurrencyUsd(annual.displayPrice), '$2,000');

  const monthly = computePlanPrice(2500, 'monthly');
  assert.equal(monthly.displayPrice, 2500);
  assert.equal(monthly.savingsPercent, 0);
});

test('createReferenceId returns formatted PMX code deterministically', () => {
  const ref = createReferenceId('ananya@pramanixlabs.com');
  assert.match(ref, /^PMX-\d{6}$/);
  assert.equal(ref, createReferenceId('ananya@pramanixlabs.com'));
});

test('resolveNavbarTheme maps surface attributes safely', () => {
  assert.equal(resolveNavbarTheme('light'), 'light');
  assert.equal(resolveNavbarTheme('dark'), 'dark');
  assert.equal(resolveNavbarTheme(null), 'dark');
  assert.equal(resolveNavbarTheme('unknown'), 'dark');
});

test('shouldSkipPreloader respects autostart query and reduced motion', () => {
  assert.equal(shouldSkipPreloader('?autostart=1', false), true);
  assert.equal(shouldSkipPreloader('', true), true);
  assert.equal(shouldSkipPreloader('?foo=bar', false), false);
});

test('stepOdometerIndex loops cleanly through stat stops', () => {
  assert.equal(stepOdometerIndex(0, 5, 1), 1);
  assert.equal(stepOdometerIndex(4, 5, 1), 0);
  assert.equal(stepOdometerIndex(0, 5, -1), 4);
});

test('filterDashboardRows filters by severity and search query', async () => {
  const { filterDashboardRows } = await import('./logic');
  const rows = [
    {
      target: 'api-v2.example.io',
      state: 'Proof attached',
      metric: 'Critical',
      severity: 'Critical',
      evidence: 'BOLA on /v2/orders/{id}',
    },
    {
      target: 'edge-cdn.example.io',
      state: 'Hardened',
      metric: 'Clean',
      severity: 'Clean',
      evidence: 'TLS 1.3 and strict HSTS verified',
    },
  ];
  assert.equal(filterDashboardRows(rows, 'all', '').length, 2);
  assert.equal(filterDashboardRows(rows, 'critical', '').length, 1);
  assert.equal(filterDashboardRows(rows, 'all', 'hsts')[0]?.target, 'edge-cdn.example.io');
  assert.equal(filterDashboardRows(rows, 'high', '').length, 0);
});

test('PRAMANIX_PRODUCTS contains exact 8 official projects with honest statuses', async () => {
  const { PRAMANIX_PRODUCTS } = await import('../data/content');
  const { BOOKING_SCOPES } = await import('./logic');

  assert.equal(PRAMANIX_PRODUCTS.length, 8);
  const byName = new Map(PRAMANIX_PRODUCTS.map((p) => [p.name, p]));

  assert.equal(byName.get('Sentinel')?.status, 'UPCOMING');
  assert.equal(byName.get('Trace')?.status, 'UPCOMING');
  assert.equal(byName.get('Blackbox')?.status, 'UPCOMING');
  assert.equal(byName.get('Kavach Scan')?.status, 'LIVE SOON');
  assert.equal(byName.get('Kavach Scan')?.featured, true);
  assert.equal(byName.get('Second Life ID')?.status, 'IN DEVELOPMENT');
  assert.equal(byName.get('Relic')?.status, 'IN DEVELOPMENT');
  assert.equal(byName.get('Restovra')?.status, 'IN DEVELOPMENT');
  assert.equal(byName.get('Pramanix AI')?.status, 'PUBLIC REPOSITORY');

  assert.equal(byName.has('Pramanix Shelf'), false);
  assert.equal(byName.has('Restrova'), false);

  for (const product of PRAMANIX_PRODUCTS) {
    assert.ok(
      (BOOKING_SCOPES as readonly string[]).includes(product.name),
      `Expected BOOKING_SCOPES to include ${product.name}`
    );
    assert.equal(product.repoUrl, undefined);
  }
});
