const test = require('node:test');
const assert = require('node:assert');
const { requireRole, requireAnyRole } = require('./authorizationGuard');

test('AuthorizationGuard', async (t) => {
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

  await t.test('requireRole', async (t) => {
    await t.test('allows access if user has the required role', () => {
      const middleware = requireRole('admin');
      const req = { user: { roles: ['user', 'admin'] } };
      const res = new MockResponse();
      let nextCalled = false;
      const next = () => { nextCalled = true; };

      middleware(req, res, next);

      assert.strictEqual(nextCalled, true, 'next() should be called');
    });

    await t.test('denies access if user lacks the required role', () => {
      const middleware = requireRole('admin');
      const req = { user: { roles: ['user'] } };
      const res = new MockResponse();
      let nextCalled = false;
      const next = () => { nextCalled = true; };

      middleware(req, res, next);

      assert.strictEqual(nextCalled, false, 'next() should not be called');
      assert.strictEqual(res.statusCode, 403);
      assert.match(res.body, /Forbidden: Insufficient privileges/);
    });

    await t.test('denies access if user has no roles array', () => {
      const middleware = requireRole('admin');
      const req = { user: {} }; // no roles array
      const res = new MockResponse();
      let nextCalled = false;
      const next = () => { nextCalled = true; };

      middleware(req, res, next);

      assert.strictEqual(nextCalled, false, 'next() should not be called');
      assert.strictEqual(res.statusCode, 403);
    });

    await t.test('denies access if user is not authenticated (no req.user)', () => {
      const middleware = requireRole('admin');
      const req = {}; // no user object
      const res = new MockResponse();
      let nextCalled = false;
      const next = () => { nextCalled = true; };

      middleware(req, res, next);

      assert.strictEqual(nextCalled, false, 'next() should not be called');
      assert.strictEqual(res.statusCode, 401);
      assert.match(res.body, /Unauthorized: User not authenticated/);
    });
  });

  await t.test('requireAnyRole', async (t) => {
    await t.test('allows access if user has at least one of the allowed roles', () => {
      const middleware = requireAnyRole(['editor', 'admin']);
      const req = { user: { roles: ['user', 'editor'] } };
      const res = new MockResponse();
      let nextCalled = false;
      const next = () => { nextCalled = true; };

      middleware(req, res, next);

      assert.strictEqual(nextCalled, true, 'next() should be called');
    });

    await t.test('denies access if user lacks all allowed roles', () => {
      const middleware = requireAnyRole(['editor', 'admin']);
      const req = { user: { roles: ['user', 'viewer'] } };
      const res = new MockResponse();
      let nextCalled = false;
      const next = () => { nextCalled = true; };

      middleware(req, res, next);

      assert.strictEqual(nextCalled, false, 'next() should not be called');
      assert.strictEqual(res.statusCode, 403);
      assert.match(res.body, /Forbidden: Insufficient privileges/);
    });

    await t.test('denies access if user is not authenticated (no req.user)', () => {
      const middleware = requireAnyRole(['editor', 'admin']);
      const req = {}; // no user object
      const res = new MockResponse();
      let nextCalled = false;
      const next = () => { nextCalled = true; };

      middleware(req, res, next);

      assert.strictEqual(nextCalled, false, 'next() should not be called');
      assert.strictEqual(res.statusCode, 401);
      assert.match(res.body, /Unauthorized: User not authenticated/);
    });
  });
});
