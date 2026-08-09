const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs/promises');
const path = require('path');
const ClarificationRepository = require('./clarificationRepository');

test('ClarificationRepository', async (t) => {
  const repo = new ClarificationRepository();
  const dbPath = path.join(__dirname, '../../data/store.json');

  const cleanDb = async () => {
    try {
      const data = await fs.readFile(dbPath, 'utf8');
      const store = JSON.parse(data);
      store['clarifications.json'] = [];
      await fs.writeFile(dbPath, JSON.stringify(store));
    } catch (e) {
      await fs.writeFile(dbPath, JSON.stringify({ 'clarifications.json': [] }));
    }
  };

  await t.test('Should create, query, and update clarification', async () => {
    await cleanDb();
    const cl = await repo.create({
      requirementId: 'req-1',
      question: 'What is the scale?'
    });

    assert.ok(cl.id);
    assert.strictEqual(cl.status, 'OPEN');

    const results = await repo.find({ requirementId: 'req-1' });
    assert.strictEqual(results.length, 1);

    const updated = await repo.update(cl.id, { status: 'RESOLVED', response: '1000 requests/sec' });
    assert.strictEqual(updated.status, 'RESOLVED');
    assert.strictEqual(updated.response, '1000 requests/sec');
  });

  t.after(async () => {
    await cleanDb();
  });
});