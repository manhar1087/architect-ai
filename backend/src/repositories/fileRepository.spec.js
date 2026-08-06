const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const FileRepository = require('./fileRepository');

test('FileRepository', async (t) => {
  let tempDir;
  let repo;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-repo-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ files: [] }), 'utf-8');
    repo = new FileRepository(tempDir);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('create and findAll', async () => {
    await repo.create({ id: 'f1', filename: 'test.png', uploaderId: 'u1' });
    await repo.create({ id: 'f2', filename: 'doc.pdf', uploaderId: 'u2' });

    const files = await repo.findAll();
    assert.strictEqual(files.length, 2);
  });

  await t.test('findById', async () => {
    await repo.create({ id: 'f1', filename: 'test.png', uploaderId: 'u1' });

    const file = await repo.findById('f1');
    assert.strictEqual(file.filename, 'test.png');

    const missing = await repo.findById('invalid');
    assert.strictEqual(missing, null);
  });

  await t.test('update', async () => {
    await repo.create({ id: 'f1', filename: 'test.png', uploaderId: 'u1' });
    const updated = await repo.update('f1', { filename: 'renamed.png' });

    assert.strictEqual(updated.filename, 'renamed.png');

    const fetched = await repo.findById('f1');
    assert.strictEqual(fetched.filename, 'renamed.png');
  });

  await t.test('delete', async () => {
    await repo.create({ id: 'f1', filename: 'test.png', uploaderId: 'u1' });
    const result = await repo.delete('f1');

    assert.strictEqual(result, true);

    const fetched = await repo.findById('f1');
    assert.strictEqual(fetched, null);
  });

  await t.test('findByUploaderId', async () => {
    await repo.create({ id: 'f1', filename: 'test.png', uploaderId: 'u1' });
    await repo.create({ id: 'f2', filename: 'doc.pdf', uploaderId: 'u2' });
    await repo.create({ id: 'f3', filename: 'image.jpg', uploaderId: 'u1' });

    const fetched = await repo.findByUploaderId('u1');
    assert.strictEqual(fetched.length, 2);
    assert.strictEqual(fetched[0].id, 'f1');
    assert.strictEqual(fetched[1].id, 'f3');
  });
});
