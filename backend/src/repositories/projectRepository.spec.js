const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const ProjectRepository = require('./projectRepository');

test('ProjectRepository', async (t) => {
  let tempDir;
  let repo;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-repo-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ projects: [] }), 'utf-8');
    repo = new ProjectRepository(tempDir);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('create and findAll', async () => {
    await repo.create({ id: 'p1', name: 'Alpha', ownerId: 'u1' });
    await repo.create({ id: 'p2', name: 'Beta', ownerId: 'u2' });

    const projects = await repo.findAll();
    assert.strictEqual(projects.length, 2);
  });

  await t.test('findByOwnerId', async () => {
    await repo.create({ id: 'p1', name: 'Alpha', ownerId: 'u1' });
    await repo.create({ id: 'p2', name: 'Beta', ownerId: 'u2' });
    await repo.create({ id: 'p3', name: 'Gamma', ownerId: 'u1' });

    const fetched = await repo.findByOwnerId('u1');
    assert.strictEqual(fetched.length, 2);
    assert.strictEqual(fetched[0].id, 'p1');
    assert.strictEqual(fetched[1].id, 'p3');
  });
});
