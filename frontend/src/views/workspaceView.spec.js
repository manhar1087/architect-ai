const test = require('node:test');
const assert = require('node:assert');
const WorkspaceView = require('./workspaceView');

test('WorkspaceView', async (t) => {
  const view = new WorkspaceView();

  await t.test('renderList handles empty state', () => {
    const html = view.renderList([]);
    assert.match(html, /No workspaces available/);
    assert.match(html, /Create New Workspace/);
  });

  await t.test('renderList renders workspaces', () => {
    const html = view.renderList([
      { id: '1', name: 'Main Workspace' }
    ]);
    assert.match(html, /Main Workspace/);
    assert.match(html, /btn-associate/);
  });

  await t.test('renderForm handles create state', () => {
    const html = view.renderForm();
    assert.match(html, /Create Workspace/);
    assert.match(html, /<button type="submit">Create<\/button>/);
  });

  await t.test('renderForm handles edit state', () => {
    const ws = { id: '1', name: 'Main' };
    const html = view.renderForm(ws, 'Error connecting');

    assert.match(html, /Edit Workspace/);
    assert.match(html, /Error connecting/);
    assert.match(html, /value="1"/);
    assert.match(html, /value="Main"/);
  });
});
