const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs/promises');
const path = require('path');
const FindingRepository = require('./findingRepository');

test('FindingRepository', async (t) => {
  const repo = new FindingRepository();
  const dbPath = path.join(__dirname, '../../data/store.json');

  // Helper to clean up database
  const cleanDb = async () => {
    try {
      const data = await fs.readFile(dbPath, 'utf8');
      const store = JSON.parse(data);
      store['findings.json'] = [];
      await fs.writeFile(dbPath, JSON.stringify(store));
    } catch (e) {
      await fs.writeFile(dbPath, JSON.stringify({ 'findings.json': [] }));
    }
  };

  await t.test('Should create and query finding', async () => {
    await cleanDb();
    const finding = await repo.create({
      requirementId: 'req-1',
      type: 'AMBIGUITY',
      message: 'Unclear constraint.'
    });

    assert.ok(finding.id);
    assert.strictEqual(finding.type, 'AMBIGUITY');

    const results = await repo.find({ requirementId: 'req-1' });
    assert.strictEqual(results.length, 1);
    assert.strictEqual(results[0].message, 'Unclear constraint.');
  });

  t.after(async () => {
    await cleanDb();
  });
});