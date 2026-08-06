const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const SettingRepository = require('../repositories/settingRepository');
const SettingService = require('./settingService');

test('SettingService', async (t) => {
  let tempDir;
  let settingRepository;
  let settingService;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-service-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ settings: [] }), 'utf-8');
    settingRepository = new SettingRepository(tempDir);
    settingService = new SettingService(settingRepository);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('updateSetting creates new global setting if not exists', async () => {
    const setting = await settingService.updateSetting('theme', 'dark');
    assert.strictEqual(setting.key, 'theme');
    assert.strictEqual(setting.value, 'dark');
    assert.strictEqual(setting.userId, null);
  });

  await t.test('updateSetting updates existing user setting', async () => {
    await settingService.updateSetting('theme', 'dark', 'u1');
    const updated = await settingService.updateSetting('theme', 'light', 'u1');
    assert.strictEqual(updated.value, 'light');
    assert.strictEqual(updated.userId, 'u1');
  });

  await t.test('getSetting falls back to global setting if user setting is missing', async () => {
    await settingService.updateSetting('theme', 'global_dark', null);

    // User u1 doesn't have a theme set, so they get global
    const result = await settingService.getSetting('theme', 'u1');
    assert.strictEqual(result.value, 'global_dark');
    assert.strictEqual(result.userId, null);
  });

  await t.test('getSetting retrieves user specific setting if available', async () => {
    await settingService.updateSetting('theme', 'global_dark', null);
    await settingService.updateSetting('theme', 'user_light', 'u1');

    const result = await settingService.getSetting('theme', 'u1');
    assert.strictEqual(result.value, 'user_light');
    assert.strictEqual(result.userId, 'u1');
  });

  await t.test('rejects invalid parameters', async () => {
    await assert.rejects(
      async () => await settingService.updateSetting('', 'val'),
      /Setting key and value are required/
    );
    await assert.rejects(
      async () => await settingService.getSetting(''),
      /Setting key is required/
    );
    await assert.rejects(
      async () => await settingService.getSetting('nonexistent'),
      /Setting not found for key: nonexistent/
    );
  });
});
