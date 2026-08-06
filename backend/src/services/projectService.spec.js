const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const ProjectRepository = require('../repositories/projectRepository');
const ProjectService = require('./projectService');

test('ProjectService', async (t) => {
  let tempDir;
  let projectRepository;
  let projectService;
  const user1 = { id: 'u1', username: 'alice' };
  const user2 = { id: 'u2', username: 'bob' };

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-service-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ projects: [] }), 'utf-8');
    projectRepository = new ProjectRepository(tempDir);
    projectService = new ProjectService(projectRepository);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('createProject succeeds for valid data', async () => {
    const project = await projectService.createProject({ name: 'Alpha' }, user1);
    assert.strictEqual(project.name, 'Alpha');
    assert.strictEqual(project.ownerId, 'u1');
  });

  await t.test('createProject rejects empty name', async () => {
    await assert.rejects(
      async () => await projectService.createProject({ name: ' ' }, user1),
      /Project name is required/
    );
  });

  await t.test('getProject retrieves project if owner matches', async () => {
    const p = await projectService.createProject({ name: 'Alpha' }, user1);
    const fetched = await projectService.getProject(p.id, user1);
    assert.strictEqual(fetched.id, p.id);
  });

  await t.test('getProject throws Forbidden if owner does not match', async () => {
    const p = await projectService.createProject({ name: 'Alpha' }, user1);
    await assert.rejects(
      async () => await projectService.getProject(p.id, user2),
      /Forbidden: You do not have access to this project/
    );
  });

  await t.test('updateProject succeeds if owner matches', async () => {
    const p = await projectService.createProject({ name: 'Alpha' }, user1);
    const updated = await projectService.updateProject(p.id, { name: 'Alpha 2' }, user1);
    assert.strictEqual(updated.name, 'Alpha 2');
  });

  await t.test('updateProject throws Forbidden if owner does not match', async () => {
    const p = await projectService.createProject({ name: 'Alpha' }, user1);
    await assert.rejects(
      async () => await projectService.updateProject(p.id, { name: 'Hacked' }, user2),
      /Forbidden: You do not have access to this project/
    );
  });

  await t.test('deleteProject succeeds if owner matches', async () => {
    const p = await projectService.createProject({ name: 'Alpha' }, user1);
    const result = await projectService.deleteProject(p.id, user1);
    assert.strictEqual(result, true);

    // verify it's gone
    const projects = await projectService.getUserProjects(user1);
    assert.strictEqual(projects.length, 0);
  });
});
