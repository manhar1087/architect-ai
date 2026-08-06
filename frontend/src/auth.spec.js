const test = require('node:test');
const assert = require('node:assert');
const AuthManager = require('./auth');

test('AuthManager', async (t) => {
  // Mock localStorage for the tests
  global.localStorage = {
    store: {},
    getItem(key) {
      return this.store[key] || null;
    },
    setItem(key, value) {
      this.store[key] = value;
    },
    removeItem(key) {
      delete this.store[key];
    },
    clear() {
      this.store = {};
    }
  };

  t.afterEach(() => {
    global.localStorage.clear();
  });

  await t.test('initializes with unauthenticated state', () => {
    const auth = new AuthManager();
    assert.strictEqual(auth.isAuthenticated(), false);
    assert.strictEqual(auth.getUser(), null);
  });

  await t.test('login successfully sets user and token', () => {
    const auth = new AuthManager();
    auth.login('testuser', 'fake-token', { roles: ['user'] });

    assert.strictEqual(auth.isAuthenticated(), true);
    assert.strictEqual(auth.getUser().username, 'testuser');
    assert.strictEqual(global.localStorage.getItem('token'), 'fake-token');
  });

  await t.test('login throws if missing required parameters', () => {
    const auth = new AuthManager();
    assert.throws(() => auth.login('', 'token'), /Username and token are required/);
    assert.throws(() => auth.login('user', ''), /Username and token are required/);
  });

  await t.test('logout clears session', () => {
    const auth = new AuthManager();
    auth.login('testuser', 'fake-token');
    assert.strictEqual(auth.isAuthenticated(), true);

    auth.logout();
    assert.strictEqual(auth.isAuthenticated(), false);
    assert.strictEqual(auth.getUser(), null);
    assert.strictEqual(global.localStorage.getItem('token'), null);
  });

  await t.test('loads session from localStorage if available', () => {
    global.localStorage.setItem('user', JSON.stringify({ username: 'saveduser' }));
    global.localStorage.setItem('token', 'saved-token');

    const auth = new AuthManager(); // Will call loadSession()
    assert.strictEqual(auth.isAuthenticated(), true);
    assert.strictEqual(auth.getUser().username, 'saveduser');
  });
});
