const test = require('node:test');
const assert = require('node:assert');
const UploadView = require('./uploadView');

test('UploadView', async (t) => {
  const view = new UploadView();

  await t.test('renders form with no projects/workspaces', () => {
    const html = view.render();
    assert.match(html, /Upload Architecture File/);
    assert.match(html, /type="file"/);
    assert.match(html, /-- None --/); // Default option for selects
  });

  await t.test('renders form with projects and workspaces context', () => {
    const html = view.render({
      projects: [{ id: 'p1', name: 'Alpha' }],
      workspaces: [{ id: 'w1', name: 'Main' }]
    });

    assert.match(html, /value="p1">Alpha<\/option>/);
    assert.match(html, /value="w1">Main<\/option>/);
  });

  await t.test('renders uploading state', () => {
    const html = view.render({ isUploading: true });

    assert.match(html, /Uploading\.\.\./);
    // Button should be disabled
    assert.match(html, /<button type="submit" disabled>/);
  });

  await t.test('renders error and success messages', () => {
    const html = view.render({ error: 'File too large', successMsg: 'Upload complete' });

    assert.match(html, /File too large/);
    assert.match(html, /Upload complete/);
  });
});
