const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const UserRepository = require('./userRepository');

test('UserRepository', async (t) => {
  let tempDir;
  let repo;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-repo-test-'));
    // Setup basic store.json so BaseRepository doesn't fail
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ users: [] }), 'utf-8');
    repo = new UserRepository(tempDir);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('create and findById', async () => {
    const user = { id: 'u1', username: 'alice' };
    await repo.create(user);

    const fetched = await repo.findById('u1');
    assert.strictEqual(fetched.username, 'alice');
  });

  await t.test('findByUsername', async () => {
    await repo.create({ id: 'u1', username: 'alice' });
    await repo.create({ id: 'u2', username: 'bob' });

    const fetched = await repo.findByUsername('bob');
    assert.strictEqual(fetched.id, 'u2');

    const notFound = await repo.findByUsername('charlie');
    assert.strictEqual(notFound, null);
  });

  await t.test('update', async () => {
    await repo.create({ id: 'u1', username: 'alice', roles: [] });
    const updated = await repo.update('u1', { roles: ['admin'] });

    assert.deepStrictEqual(updated.roles, ['admin']);

    const fetched = await repo.findById('u1');
    assert.deepStrictEqual(fetched.roles, ['admin']);
  });

  await t.test('delete', async () => {
    await repo.create({ id: 'u1', username: 'alice' });
    const result = await repo.delete('u1');

    assert.strictEqual(result, true);

    const fetched = await repo.findById('u1');
    assert.strictEqual(fetched, null);
  });
});
