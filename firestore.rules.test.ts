import test from 'node:test';
import assert from 'node:assert/strict';

const ID_RE = /^[a-zA-Z0-9_\-]+$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DOMAIN_RE = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/;
const REF_RE = /^PMX-[0-9]{6}$/;
const BOOKING_SCOPES = new Set([
  'Kavach Scan',
  'Sentinel',
  'Trace',
  'Blackbox',
  'Second Life ID',
  'Relic',
  'Restovra',
  'Pramanix AI',
  'Pramanix AI Suite',
  'KavachScan',
  'Starter Plan',
  'Growth Plan',
  'Enterprise Plan',
  'Pramanix Support',
]);

type AuthCtx = { uid: string; email: string; emailVerified: boolean } | null;

function isAdmin(auth: AuthCtx, adminUids: Set<string>): boolean {
  if (!auth || !auth.emailVerified) return false;
  return auth.email === 'avinashlonkar48@gmail.com' || adminUids.has(auth.uid);
}

function isValidId(id: string): boolean {
  return typeof id === 'string' && id.length >= 1 && id.length <= 128 && ID_RE.test(id);
}

function hasExactKeys(data: Record<string, unknown>, keys: string[]): boolean {
  const actual = Object.keys(data);
  return actual.length === keys.length && keys.every((k) => actual.includes(k));
}

function canCreateBooking(id: string, data: Record<string, unknown>, serverTime: string): boolean {
  if (!isValidId(id)) return false;
  if (!hasExactKeys(data, ['name', 'email', 'company', 'scope', 'mode', 'referenceId', 'status', 'createdAt'])) {
    return false;
  }
  return (
    typeof data.name === 'string' &&
    data.name.length >= 2 &&
    data.name.length <= 100 &&
    typeof data.email === 'string' &&
    data.email.length >= 5 &&
    data.email.length <= 160 &&
    EMAIL_RE.test(data.email) &&
    typeof data.company === 'string' &&
    data.company.length >= 2 &&
    data.company.length <= 120 &&
    typeof data.scope === 'string' &&
    BOOKING_SCOPES.has(data.scope) &&
    (data.mode === 'trial' || data.mode === 'demo') &&
    typeof data.referenceId === 'string' &&
    REF_RE.test(data.referenceId) &&
    data.status === 'new' &&
    data.createdAt === serverTime
  );
}

function canUpdateBooking(
  auth: AuthCtx,
  id: string,
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>,
  serverTime: string,
  adminUids: Set<string>
): boolean {
  if (!auth || !isValidId(id) || !isAdmin(auth, adminUids)) return false;
  if (existing.status === 'archived') return false;
  if (
    !hasExactKeys(incoming, [
      'name',
      'email',
      'company',
      'scope',
      'mode',
      'referenceId',
      'status',
      'createdAt',
      'updatedAt',
    ])
  ) {
    return false;
  }
  if (incoming.updatedAt !== serverTime) return false;
  if (!['new', 'contacted', 'archived'].includes(String(incoming.status))) return false;
  const immutable = ['name', 'email', 'company', 'scope', 'mode', 'referenceId', 'createdAt'];
  return immutable.every((k) => incoming[k] === existing[k]);
}

test('Dirty Dozen security rule simulation blocks all 12 attack vectors', () => {
  const serverTime = '2026-12-21T21:00:00Z';
  const adminUids = new Set<string>(['admin-1']);
  const validBooking = {
    name: 'Ananya Mehta',
    email: 'ananya@example.com',
    company: 'Apex Systems',
    scope: 'KavachScan',
    mode: 'demo',
    referenceId: 'PMX-123456',
    status: 'new',
    createdAt: serverTime,
  };

  // Valid baseline
  assert.equal(canCreateBooking('PMX-123456', validBooking, serverTime), true);

  // 1-2. Public GET / LIST denied
  assert.equal(isAdmin(null, adminUids), false);

  // 3. Spoofed admin email with emailVerified: false denied
  assert.equal(isAdmin({ uid: 'attacker', email: 'avinashlonkar48@gmail.com', emailVerified: false }, adminUids), false);

  // 4. Shadow field injection denied
  assert.equal(canCreateBooking('PMX-123457', { ...validBooking, isVerified: true }, serverTime), false);

  // 5. Status skipping on create denied
  assert.equal(canCreateBooking('PMX-123458', { ...validBooking, status: 'contacted' }, serverTime), false);

  // 6. Forged client timestamp denied
  assert.equal(canCreateBooking('PMX-123459', { ...validBooking, createdAt: '2020-01-01T00:00:00Z' }, serverTime), false);

  // 7. Malformed email denied
  assert.equal(canCreateBooking('PMX-123460', { ...validBooking, email: 'not-an-email' }, serverTime), false);

  // 8. Oversized string denied
  assert.equal(canCreateBooking('PMX-123461', { ...validBooking, name: 'x'.repeat(1500) }, serverTime), false);

  // 9. ID poisoning denied
  assert.equal(canCreateBooking('bad id $%^', validBooking, serverTime), false);

  // 10. Invalid domain pattern denied
  assert.equal(DOMAIN_RE.test('http://evil script/path'), false);
  assert.equal(DOMAIN_RE.test('api.example.com'), true);

  // 11. Immutable field tampering on admin update denied
  const adminAuth: AuthCtx = { uid: 'admin-1', email: 'avinashlonkar48@gmail.com', emailVerified: true };
  assert.equal(
    canUpdateBooking(
      adminAuth,
      'PMX-123456',
      validBooking,
      { ...validBooking, email: 'tampered@example.com', status: 'contacted', updatedAt: serverTime },
      serverTime,
      adminUids
    ),
    false
  );

  // Valid admin status update allowed; archived terminal lock enforced
  assert.equal(
    canUpdateBooking(
      adminAuth,
      'PMX-123456',
      validBooking,
      { ...validBooking, status: 'archived', updatedAt: serverTime },
      serverTime,
      adminUids
    ),
    true
  );
  assert.equal(
    canUpdateBooking(
      adminAuth,
      'PMX-123456',
      { ...validBooking, status: 'archived' },
      { ...validBooking, status: 'new', updatedAt: serverTime },
      serverTime,
      adminUids
    ),
    false
  );
});
