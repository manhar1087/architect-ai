const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs/promises');
const path = require('path');
const TraceabilityRepository = require('./traceabilityRepository');

test('TraceabilityRepository', async (t) => {
  const repo = new TraceabilityRepository();
  const dbPath = path.join(__dirname, '../../data/store.json');

  const cleanDb = async () => {
    try {
      const data = await fs.readFile(dbPath, 'utf8');
      const store = JSON.parse(data);
      store['traceability_links.json'] = [];
      await fs.writeFile(dbPath, JSON.stringify(store));
    } catch (e) {
      await fs.writeFile(dbPath, JSON.stringify({ 'traceability_links.json': [] }));
    }
  };

  await t.test('Should create and query traceability links', async () => {
    await cleanDb();
    const link = await repo.create({
      sourceId: 'req-1',
      targetId: 'req-2',
      relationType: 'REFINED_TO'
    });

    assert.ok(link.id);

    const sources = await repo.find({ sourceId: 'req-1' });
    assert.strictEqual(sources.length, 1);
    assert.strictEqual(sources[0].targetId, 'req-2');
  });

  t.after(async () => {
    await cleanDb();
  });
});