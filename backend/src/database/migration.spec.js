const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const Migration = require('./migration');

test('Database Migration', async (t) => {
  let tempDir;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-db-test-'));
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('initDB initializes fresh database with default settings', () => {
    const migration = new Migration(tempDir);
    const result = migration.initDB();

    assert.strictEqual(result.status, 'initialized');
    assert.strictEqual(result.store.settings.length, 1);
    assert.strictEqual(result.store.settings[0].key, 'theme');

    const dbFile = path.join(tempDir, 'store.json');
    assert.strictEqual(fs.existsSync(dbFile), true);
  });

  await t.test('initDB loads existing database if present', () => {
    const migration1 = new Migration(tempDir);
    migration1.initDB();

    // Now re-initialize
    const migration2 = new Migration(tempDir);
    const result = migration2.initDB();

    assert.strictEqual(result.status, 'loaded');
    assert.strictEqual(result.store.settings.length, 1);
  });
});
