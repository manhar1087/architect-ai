const test = require('node:test');
const assert = require('node:assert');
const SessionManager = require('./sessionManager');

test('SessionManager', async (t) => {
  const secret = 'test-secret-key';
  const manager = new SessionManager(secret);

  await t.test('throws if instantiated without secret', () => {
    assert.throws(() => new SessionManager(), /requires a secret key/);
  });

  await t.test('generates a valid token', () => {
    const payload = { userId: 1, username: 'testuser' };
    const token = manager.generateToken(payload);

    assert.ok(typeof token === 'string');
    assert.strictEqual(token.split('.').length, 3);
  });

  await t.test('verifies a valid token', () => {
    const payload = { userId: 1, username: 'testuser' };
    const token = manager.generateToken(payload);

    const verified = manager.verifyToken(token);
    assert.strictEqual(verified.userId, 1);
    assert.strictEqual(verified.username, 'testuser');
    assert.ok(verified.iat);
    assert.ok(verified.exp);
  });

  await t.test('throws on token with invalid signature', () => {
    const payload = { userId: 1 };
    const token = manager.generateToken(payload);

    // Tamper with payload
    const parts = token.split('.');
    parts[1] = Buffer.from(JSON.stringify({ userId: 2 })).toString('base64url');
    const tamperedToken = parts.join('.');

    assert.throws(() => manager.verifyToken(tamperedToken), /Invalid signature/);
  });

  await t.test('throws on expired token', () => {
    const payload = { userId: 1 };
    // Token expires in -10 seconds
    const token = manager.generateToken(payload, -10);

    assert.throws(() => manager.verifyToken(token), /Token expired/);
  });

  await t.test('throws on completely malformed token', () => {
    assert.throws(() => manager.verifyToken('not.a.token'), /Invalid (token|signature)/);
    assert.throws(() => manager.verifyToken(null), /Invalid token format/);
    assert.throws(() => manager.verifyToken(123), /Invalid token format/);
  });
});
