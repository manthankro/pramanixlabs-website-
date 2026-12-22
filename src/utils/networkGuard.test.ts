import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePostureScore,
  evaluateSecurityHeaders,
  isPublicIpAddress,
  normalizeScanDomain,
} from './networkGuard';

test('normalizeScanDomain strips protocol/path and blocks IPs and internal domains', () => {
  assert.deepEqual(normalizeScanDomain('https://www.GitHub.com/security?tab=1'), {
    valid: true,
    domain: 'github.com',
  });
  assert.equal(normalizeScanDomain('localhost').valid, false);
  assert.equal(normalizeScanDomain('127.0.0.1').valid, false);
  assert.equal(normalizeScanDomain('169.254.169.254').valid, false);
  assert.equal(normalizeScanDomain('service.internal').valid, false);
  assert.equal(normalizeScanDomain('printer.local').valid, false);
  assert.equal(normalizeScanDomain('not a domain').valid, false);
});

test('isPublicIpAddress blocks private, loopback, link-local, metadata, and mapped IPv6', () => {
  assert.equal(isPublicIpAddress('127.0.0.1'), false);
  assert.equal(isPublicIpAddress('10.0.5.12'), false);
  assert.equal(isPublicIpAddress('172.16.0.1'), false);
  assert.equal(isPublicIpAddress('172.31.255.255'), false);
  assert.equal(isPublicIpAddress('192.168.1.10'), false);
  assert.equal(isPublicIpAddress('169.254.169.254'), false);
  assert.equal(isPublicIpAddress('100.64.0.1'), false);
  assert.equal(isPublicIpAddress('0.0.0.0'), false);
  assert.equal(isPublicIpAddress('::1'), false);
  assert.equal(isPublicIpAddress('fe80::1'), false);
  assert.equal(isPublicIpAddress('fd00::1'), false);
  assert.equal(isPublicIpAddress('::ffff:127.0.0.1'), false);
  assert.equal(isPublicIpAddress('::ffff:169.254.169.254'), false);

  assert.equal(isPublicIpAddress('1.1.1.1'), true);
  assert.equal(isPublicIpAddress('8.8.8.8'), true);
  assert.equal(isPublicIpAddress('172.32.0.1'), true);
  assert.equal(isPublicIpAddress('2606:4700:4700::1111'), true);
});

test('evaluateSecurityHeaders and computePostureScore score hardened vs weak headers accurately', () => {
  const strong = evaluateSecurityHeaders({
    'strict-transport-security': 'max-age=31536000; includeSubDomains',
    'content-security-policy': "default-src 'self'; frame-ancestors 'none'",
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'strict-origin-when-cross-origin',
    'permissions-policy': 'camera=(), microphone=()',
    server: 'cloudflare',
  });
  assert.equal(strong.missingCount, 0);
  assert.equal(strong.warningCount, 0);
  assert.equal(
    computePostureScore({
      httpsReachable: true,
      tlsValid: true,
      hasSpf: true,
      hasDmarc: true,
      headers: strong.checks,
    }),
    100
  );

  const weak = evaluateSecurityHeaders({
    'x-powered-by': 'Express',
  });
  assert.equal(weak.missingCount, 6);
  assert.equal(weak.warningCount, 1);
  assert.equal(
    computePostureScore({
      httpsReachable: true,
      tlsValid: true,
      hasSpf: false,
      hasDmarc: false,
      headers: weak.checks,
    }),
    15
  );
});
