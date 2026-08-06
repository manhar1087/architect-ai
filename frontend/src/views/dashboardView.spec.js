const test = require('node:test');
const assert = require('node:assert');
const DashboardView = require('./dashboardView');

test('DashboardView', async (t) => {
  const view = new DashboardView();

  await t.test('renders empty state correctly', () => {
    const html = view.render({});
    assert.match(html, /Welcome to the Dashboard, User/);
    assert.match(html, /No recent projects found/);
    assert.match(html, /No recent workspaces found/);
  });

  await t.test('renders with data correctly', () => {
    const html = view.render({
      userName: 'Alice',
      recentProjects: [{ name: 'Project A' }],
      recentWorkspaces: [{ name: 'Workspace 1' }]
    });

    assert.match(html, /Welcome to the Dashboard, Alice/);
    assert.match(html, /Project A/);
    assert.match(html, /Workspace 1/);
    // Ensure "no recent" string is absent
    assert.strictEqual(html.includes('No recent projects found'), false);
  });
});
