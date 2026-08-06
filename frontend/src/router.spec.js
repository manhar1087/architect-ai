const test = require('node:test');
const assert = require('node:assert');
const Router = require('./router');
const AuthManager = require('./auth');

test('Router', async (t) => {
  // Clear any global mock before tests
  global.localStorage = {
    store: {},
    getItem(key) { return this.store[key] || null; },
    setItem(key, value) { this.store[key] = value; },
    removeItem(key) { delete this.store[key]; },
    clear() { this.store = {}; }
  };

  await t.test('guardRoute allows unprotected route for unauthenticated user', () => {
    const auth = new AuthManager();
    const router = new Router(auth);
    router.addRoute('/login', false, () => {});

    const result = router.guardRoute('/login');
    assert.strictEqual(result.allowed, true);
    assert.strictEqual(result.route.path, '/login');
  });

  await t.test('guardRoute denies protected route for unauthenticated user', () => {
    const auth = new AuthManager();
    const router = new Router(auth);
    router.addRoute('/dashboard', true, () => {});

    const result = router.guardRoute('/dashboard');
    assert.strictEqual(result.allowed, false);
    assert.strictEqual(result.redirect, '/login');
  });

  await t.test('guardRoute allows protected route for authenticated user', () => {
    const auth = new AuthManager();
    auth.login('testuser', 'token');

    const router = new Router(auth);
    router.addRoute('/dashboard', true, () => {});

    const result = router.guardRoute('/dashboard');
    assert.strictEqual(result.allowed, true);
    assert.strictEqual(result.route.path, '/dashboard');
  });

  await t.test('navigate redirects unauthenticated user to login', () => {
    const auth = new AuthManager();
    // make sure user isn't authenticated
    auth.logout();

    const router = new Router(auth);
    let loginRendered = false;

    router.addRoute('/dashboard', true, () => {});
    router.addRoute('/login', false, () => { loginRendered = true; });

    const result = router.navigate('/dashboard');
    assert.strictEqual(result.path, '/login');
    assert.strictEqual(loginRendered, true);
  });
});
