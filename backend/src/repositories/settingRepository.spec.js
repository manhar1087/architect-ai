const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const SettingRepository = require('./settingRepository');

test('SettingRepository', async (t) => {
  let tempDir;
  let repo;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-repo-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ settings: [] }), 'utf-8');
    repo = new SettingRepository(tempDir);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('findByKey', async () => {
    await repo.create({ id: 's1', key: 'theme', value: 'dark', userId: null });
    await repo.create({ id: 's2', key: 'theme', value: 'light', userId: 'u1' });

    const globalSetting = await repo.findByKey('theme');
    assert.strictEqual(globalSetting.value, 'dark');

    const userSetting = await repo.findByKey('theme', 'u1');
    assert.strictEqual(userSetting.value, 'light');

    const missing = await repo.findByKey('theme', 'u2');
    assert.strictEqual(missing, null);
  });
});
