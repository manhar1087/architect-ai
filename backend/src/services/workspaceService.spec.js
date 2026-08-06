const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const WorkspaceRepository = require('../repositories/workspaceRepository');
const ProjectRepository = require('../repositories/projectRepository');
const ProjectService = require('./projectService');
const WorkspaceService = require('./workspaceService');

test('WorkspaceService', async (t) => {
  let tempDir;
  let workspaceRepository;
  let projectRepository;
  let projectService;
  let workspaceService;

  const user1 = { id: 'u1', username: 'alice' };
  const user2 = { id: 'u2', username: 'bob' };

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-service-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ workspaces: [], projects: [] }), 'utf-8');

    workspaceRepository = new WorkspaceRepository(tempDir);
    projectRepository = new ProjectRepository(tempDir);
    projectService = new ProjectService(projectRepository);
    workspaceService = new WorkspaceService(workspaceRepository, projectService);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('createWorkspace succeeds for valid data', async () => {
    const ws = await workspaceService.createWorkspace({ name: 'Main' }, user1);
    assert.strictEqual(ws.name, 'Main');
    assert.strictEqual(ws.ownerId, 'u1');
  });

  await t.test('getWorkspace throws Forbidden if owner does not match', async () => {
    const ws = await workspaceService.createWorkspace({ name: 'Main' }, user1);
    await assert.rejects(
      async () => await workspaceService.getWorkspace(ws.id, user2),
      /Forbidden: You do not have access to this workspace/
    );
  });

  await t.test('updateWorkspace succeeds if owner matches', async () => {
    const ws = await workspaceService.createWorkspace({ name: 'Main' }, user1);
    const updated = await workspaceService.updateWorkspace(ws.id, { name: 'Main 2' }, user1);
    assert.strictEqual(updated.name, 'Main 2');
  });

  await t.test('deleteWorkspace succeeds if owner matches', async () => {
    const ws = await workspaceService.createWorkspace({ name: 'Main' }, user1);
    const result = await workspaceService.deleteWorkspace(ws.id, user1);
    assert.strictEqual(result, true);
  });

  await t.test('associateProject links project to workspace successfully', async () => {
    const ws = await workspaceService.createWorkspace({ name: 'Main' }, user1);
    const proj = await projectService.createProject({ name: 'Alpha' }, user1);

    const updatedProj = await workspaceService.associateProject(ws.id, proj.id, user1);
    assert.strictEqual(updatedProj.workspaceId, ws.id);
  });

  await t.test('associateProject throws if user owns project but not workspace', async () => {
    const ws = await workspaceService.createWorkspace({ name: 'Main' }, user1);
    const proj = await projectService.createProject({ name: 'Alpha' }, user2);

    await assert.rejects(
      async () => await workspaceService.associateProject(ws.id, proj.id, user2),
      /Forbidden: You do not have access to this workspace/
    );
  });
});
