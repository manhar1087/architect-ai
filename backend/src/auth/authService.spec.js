const test = require('node:test');
const assert = require('node:assert');
const AuthService = require('./authService');
const SessionManager = require('./sessionManager');

// Mock User Repository for testing
class MockUserRepository {
  constructor() {
    this.users = new Map();
  }

  addUser(user) {
    this.users.set(user.username, user);
  }

  async findByUsername(username) {
    return this.users.get(username) || null;
  }
}

test('AuthService', async (t) => {
  const sessionManager = new SessionManager('test-secret-key');
  const userRepository = new MockUserRepository();
  const authService = new AuthService(userRepository, sessionManager);

  // Set up test user
  const password = 'securePassword123';
  const { hash, salt } = AuthService.hashPassword(password);

  userRepository.addUser({
    id: 1,
    username: 'testuser',
    passwordHash: hash,
    passwordSalt: salt,
    roles: ['user']
  });

  await t.test('login succeeds with valid credentials', async () => {
    const result = await authService.login('testuser', 'securePassword123');

    assert.ok(result.token);
    assert.strictEqual(result.user.username, 'testuser');
    assert.strictEqual(result.user.id, 1);

    // Verify token is valid
    const payload = sessionManager.verifyToken(result.token);
    assert.strictEqual(payload.username, 'testuser');
  });

  await t.test('login fails with missing username or password', async () => {
    await assert.rejects(
      async () => await authService.login('', 'password'),
      /Username and password are required/
    );
    await assert.rejects(
      async () => await authService.login('user', ''),
      /Username and password are required/
    );
  });

  await t.test('login fails with incorrect password', async () => {
    await assert.rejects(
      async () => await authService.login('testuser', 'wrongPassword'),
      /Invalid username or password/
    );
  });

  await t.test('login fails with non-existent user', async () => {
    await assert.rejects(
      async () => await authService.login('unknownuser', 'password123'),
      /Invalid username or password/
    );
  });
});
