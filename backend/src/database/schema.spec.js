const test = require('node:test');
const assert = require('node:assert');
const { User, Project, Workspace, Setting, FileMetadata } = require('./schema');

test('Database Schema Models', async (t) => {
  await t.test('User model instantiation', () => {
    const user = new User({ id: 1, username: 'test', passwordHash: 'h', passwordSalt: 's' });
    assert.strictEqual(user.id, 1);
    assert.strictEqual(user.username, 'test');
    assert.deepStrictEqual(user.roles, []);
    assert.ok(user.createdAt);
  });

  await t.test('Project model instantiation', () => {
    const project = new Project({ id: 'p1', name: 'Alpha', ownerId: 1 });
    assert.strictEqual(project.name, 'Alpha');
    assert.strictEqual(project.workspaceId, null);
    assert.strictEqual(project.ownerId, 1);
  });

  await t.test('Workspace model instantiation', () => {
    const ws = new Workspace({ id: 'w1', name: 'Engineering', ownerId: 1 });
    assert.strictEqual(ws.name, 'Engineering');
    assert.strictEqual(ws.ownerId, 1);
  });

  await t.test('Setting model instantiation', () => {
    const setting = new Setting({ id: 's1', key: 'theme', value: 'dark' });
    assert.strictEqual(setting.key, 'theme');
    assert.strictEqual(setting.value, 'dark');
    assert.strictEqual(setting.userId, null);
  });

  await t.test('FileMetadata model instantiation', () => {
    const file = new FileMetadata({ id: 'f1', filename: 'arch.png', path: '/up/arch.png', size: 1024, mimeType: 'image/png', uploaderId: 1 });
    assert.strictEqual(file.filename, 'arch.png');
    assert.strictEqual(file.uploaderId, 1);
  });
});
