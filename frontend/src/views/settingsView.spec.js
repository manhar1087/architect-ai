const test = require('node:test');
const assert = require('node:assert');
const SettingsView = require('./settingsView');

test('SettingsView', async (t) => {
  const view = new SettingsView();

  await t.test('renders form with default empty settings', () => {
    const html = view.render();
    assert.match(html, /User Settings/);
    assert.match(html, /Save Settings/);
    assert.strictEqual(html.includes('selected'), false); // Default dropdown state
  });

  await t.test('renders form with provided settings', () => {
    const html = view.render({ theme: 'dark', notifications: 'true' });
    assert.match(html, /value="dark" selected/);
    assert.match(html, /checked/);
  });

  await t.test('renders error and success messages', () => {
    const html = view.render({}, 'Save failed', 'Saved successfully');
    assert.match(html, /Save failed/);
    assert.match(html, /Saved successfully/);
  });
});
