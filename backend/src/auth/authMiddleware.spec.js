const test = require('node:test');
const assert = require('node:assert');
const { createAuthMiddleware } = require('./authMiddleware');
const SessionManager = require('./sessionManager');

test('AuthMiddleware', async (t) => {
  const sessionManager = new SessionManager('test-secret-key');
  const authMiddleware = createAuthMiddleware(sessionManager);

  // Generate a valid token
  const validToken = sessionManager.generateToken({ userId: 1, username: 'testuser' });

  // Mock response object to capture calls
  class MockResponse {
    constructor() {
      this.statusCode = 200;
      this.headers = {};
      this.body = '';
    }
    status(code) {
      this.statusCode = code;
      return this;
    }
    json(data) {
      this.body = JSON.stringify(data);
      return this;
    }
    setHeader(name, value) {
      this.headers[name] = value;
    }
    end(data) {
      this.body = data;
    }
  }

  await t.test('authenticates with valid Bearer token in header', () => {
    const req = {
      headers: {
        authorization: `Bearer ${validToken}`
      }
    };
    const res = new MockResponse();
    let nextCalled = false;
    const next = () => { nextCalled = true; };

    authMiddleware(req, res, next);

    assert.ok(nextCalled, 'next() should be called');
    assert.strictEqual(req.user.username, 'testuser');
    assert.strictEqual(req.user.userId, 1);
  });

  await t.test('authenticates with valid token in cookie', () => {
    const req = {
      headers: {
        cookie: `some_other_cookie=value; architect_session=${validToken}`
      }
    };
    const res = new MockResponse();
    let nextCalled = false;
    const next = () => { nextCalled = true; };

    authMiddleware(req, res, next);

    assert.ok(nextCalled, 'next() should be called');
    assert.strictEqual(req.user.username, 'testuser');
  });

  await t.test('rejects request with no token', () => {
    const req = { headers: {} };
    const res = new MockResponse();
    let nextCalled = false;
    const next = () => { nextCalled = true; };

    authMiddleware(req, res, next);

    assert.strictEqual(nextCalled, false, 'next() should not be called');
    assert.strictEqual(res.statusCode, 401);
    assert.match(res.body, /Unauthorized: No token provided/);
  });

  await t.test('rejects request with invalid token', () => {
    const req = {
      headers: {
        authorization: 'Bearer invalid.token.here'
      }
    };
    const res = new MockResponse();
    let nextCalled = false;
    const next = () => { nextCalled = true; };

    authMiddleware(req, res, next);

    assert.strictEqual(nextCalled, false, 'next() should not be called');
    assert.strictEqual(res.statusCode, 401);
    assert.match(res.body, /Unauthorized: Invalid (token|signature)/);
  });

  await t.test('rejects expired token', () => {
    const expiredToken = sessionManager.generateToken({ userId: 1 }, -10);
    const req = {
      headers: {
        authorization: `Bearer ${expiredToken}`
      }
    };
    const res = new MockResponse();
    let nextCalled = false;
    const next = () => { nextCalled = true; };

    authMiddleware(req, res, next);

    assert.strictEqual(nextCalled, false, 'next() should not be called');
    assert.strictEqual(res.statusCode, 401);
    assert.match(res.body, /Unauthorized: Token expired/);
  });
});
