const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');

const Migration = require('../../backend/src/database/migration');
const SessionManager = require('../../backend/src/auth/sessionManager');
const AuthService = require('../../backend/src/auth/authService');
const UserRepository = require('../../backend/src/repositories/userRepository');
const ProjectRepository = require('../../backend/src/repositories/projectRepository');
const WorkspaceRepository = require('../../backend/src/repositories/workspaceRepository');
const ProjectService = require('../../backend/src/services/projectService');
const WorkspaceService = require('../../backend/src/services/workspaceService');

test('Integration: End-to-End Service Flow', async (t) => {
  let tempDir;
  let authService;
  let projectService;
  let workspaceService;

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-integration-test-'));

    // Initialize DB Migration
    const migration = new Migration(tempDir);
    migration.initDB();

    // Wire up dependencies
    const userRepository = new UserRepository(tempDir);
    const sessionManager = new SessionManager('test-secret-key');
    authService = new AuthService(userRepository, sessionManager);

    const projectRepository = new ProjectRepository(tempDir);
    projectService = new ProjectService(projectRepository);

    const workspaceRepository = new WorkspaceRepository(tempDir);
    workspaceService = new WorkspaceService(workspaceRepository, projectService);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('Full Flow: Login, Create Project, Create Workspace, Associate', async () => {
    // 1. Setup User Manually in DB
    const userRepository = new UserRepository(tempDir);
    const { hash, salt } = AuthService.hashPassword('password123');
    await userRepository.create({ id: 'u1', username: 'integration_user', passwordHash: hash, passwordSalt: salt });

    // 2. Login
    const loginResult = await authService.login('integration_user', 'password123');
    assert.ok(loginResult.token);
    const userContext = loginResult.user;

    // 3. Create Project
    const project = await projectService.createProject({ name: 'Integrate App' }, userContext);
    assert.strictEqual(project.ownerId, 'u1');

    // 4. Create Workspace
    const workspace = await workspaceService.createWorkspace({ name: 'Integration Core' }, userContext);
    assert.strictEqual(workspace.ownerId, 'u1');

    // 5. Associate Project with Workspace
    const updatedProject = await workspaceService.associateProject(workspace.id, project.id, userContext);
    assert.strictEqual(updatedProject.workspaceId, workspace.id);

    // 6. Verify associations
    const retrievedProject = await projectService.getProject(project.id, userContext);
    assert.strictEqual(retrievedProject.workspaceId, workspace.id);
  });
});
