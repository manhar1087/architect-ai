const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs/promises');
const path = require('path');
const RequirementRepository = require('./requirementRepository');

test('RequirementRepository', async (t) => {
  const repo = new RequirementRepository();
  const dbPath = path.join(__dirname, '../../data/store.json');

  // Helper to clean up database
  const cleanDb = async () => {
    try {
      const data = await fs.readFile(dbPath, 'utf8');
      const store = JSON.parse(data);
      store['requirements.json'] = [];
      await fs.writeFile(dbPath, JSON.stringify(store));
    } catch (e) {
      // If store doesn't exist yet or is invalid, just initialize it
      await fs.writeFile(dbPath, JSON.stringify({ 'requirements.json': [] }));
    }
  };

  await t.test('Should create and retrieve a requirement', async () => {
    await cleanDb();
    const req = await repo.create({
      projectId: 'proj-1',
      workspaceId: 'ws-1',
      originalInput: 'System should scale.'
    });

    assert.ok(req.id);
    assert.strictEqual(req.originalInput, 'System should scale.');
    assert.strictEqual(req.status, 'ORIGINAL_INPUT');

    const found = await repo.findById(req.id);
    assert.strictEqual(found.id, req.id);
  });

  await t.test('Should update requirement status via transition', async () => {
    await cleanDb();
    const req = await repo.create({
      projectId: 'proj-1',
      workspaceId: 'ws-1',
      originalInput: 'System should scale.'
    });

    const updated = await repo.update(req.id, { status: 'EXTRACTED' });
    assert.strictEqual(updated.status, 'EXTRACTED');

    // Traceability should have 2 entries
    assert.strictEqual(updated.traceability.history.length, 2);
    assert.strictEqual(updated.traceability.history[1].status, 'EXTRACTED');
  });

  await t.test('Should query requirements by project', async () => {
     await cleanDb();
     await repo.create({ projectId: 'proj-1', workspaceId: 'ws-1', originalInput: 'Req 1' });
     await repo.create({ projectId: 'proj-2', workspaceId: 'ws-1', originalInput: 'Req 2' });

     const results = await repo.find({ projectId: 'proj-1' });
     assert.strictEqual(results.length, 1);
     assert.strictEqual(results[0].originalInput, 'Req 1');
  });

  t.after(async () => {
    await cleanDb();
  });
});