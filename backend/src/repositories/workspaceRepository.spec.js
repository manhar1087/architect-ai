const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const WorkspaceRepository = require('./workspaceRepository');

test('WorkspaceRepository', async (t) => {
  let tempDir;
  let repo;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-repo-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ workspaces: [] }), 'utf-8');
    repo = new WorkspaceRepository(tempDir);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('create and delete', async () => {
    await repo.create({ id: 'w1', name: 'Main WS', ownerId: 'u1' });
    let fetched = await repo.findById('w1');
    assert.strictEqual(fetched.name, 'Main WS');

    await repo.delete('w1');
    fetched = await repo.findById('w1');
    assert.strictEqual(fetched, null);
  });
});
