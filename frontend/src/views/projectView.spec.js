const test = require('node:test');
const assert = require('node:assert');
const ProjectView = require('./projectView');

test('ProjectView', async (t) => {
  const view = new ProjectView();

  await t.test('renderList handles empty state', () => {
    const html = view.renderList([]);
    assert.match(html, /No projects available/);
    assert.match(html, /Create New Project/);
  });

  await t.test('renderList renders projects', () => {
    const html = view.renderList([
      { id: '1', name: 'Alpha', description: 'desc alpha' }
    ]);
    assert.match(html, /Alpha/);
    assert.match(html, /desc alpha/);
    assert.match(html, /btn-edit/);
    assert.match(html, /btn-delete/);
  });

  await t.test('renderForm handles create state', () => {
    const html = view.renderForm();
    assert.match(html, /Create Project/);
    assert.match(html, /<button type="submit">Create<\/button>/);
    assert.strictEqual(html.includes('value="Alpha"'), false);
  });

  await t.test('renderForm handles edit state and error', () => {
    const project = { id: '1', name: 'Alpha', description: 'd' };
    const html = view.renderForm(project, 'Name is required');

    assert.match(html, /Edit Project/);
    assert.match(html, /Name is required/);
    assert.match(html, /value="1"/);
    assert.match(html, /value="Alpha"/);
    assert.match(html, /<button type="submit">Update<\/button>/);
  });
});
