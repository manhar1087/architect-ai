const { Workspace } = require('../database/schema');

class WorkspaceService {
  constructor(workspaceRepository, projectService = null) {
    this.workspaceRepository = workspaceRepository;
    this.projectService = projectService;
  }

  /**
   * Creates a new workspace owned by the specified user.
   */
  async createWorkspace(data, user) {
    if (!user || !user.id) {
      throw new Error('User context is required to create a workspace');
    }
    if (!data || !data.name || data.name.trim() === '') {
      throw new Error('Workspace name is required');
    }

    const workspace = new Workspace({
      id: `ws_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name: data.name.trim(),
      ownerId: user.id
    });

    return await this.workspaceRepository.create(workspace);
  }

  /**
   * Gets a workspace by ID, ensuring the requesting user has access.
   */
  async getWorkspace(id, user) {
    if (!user || !user.id) {
      throw new Error('User context is required to access a workspace');
    }

    const workspace = await this.workspaceRepository.findById(id);
    if (!workspace) {
      throw new Error('Workspace not found');
    }

    if (workspace.ownerId !== user.id) {
      throw new Error('Forbidden: You do not have access to this workspace');
    }

    return workspace;
  }

  /**
   * Gets all workspaces owned by the requesting user.
   */
  async getUserWorkspaces(user) {
    if (!user || !user.id) {
      throw new Error('User context is required');
    }
    return await this.workspaceRepository.findByOwnerId(user.id);
  }

  /**
   * Updates an existing workspace, ensuring the requesting user has access.
   */
  async updateWorkspace(id, data, user) {
    const workspace = await this.getWorkspace(id, user);

    const updates = {};
    if (data.name !== undefined) updates.name = data.name.trim();

    if (Object.keys(updates).length === 0) {
      return workspace;
    }

    return await this.workspaceRepository.update(id, updates);
  }

  /**
   * Deletes a workspace, ensuring the requesting user has access.
   */
  async deleteWorkspace(id, user) {
    await this.getWorkspace(id, user);
    return await this.workspaceRepository.delete(id);
  }

  /**
   * Associates a project with a workspace.
   * Ensures the user owns both the project and the workspace.
   */
  async associateProject(workspaceId, projectId, user) {
    if (!this.projectService) {
      throw new Error('ProjectService is required to associate projects');
    }

    // Verify workspace access (throws if not found or no access)
    await this.getWorkspace(workspaceId, user);

    // Update the project via ProjectService (which verifies project access)
    return await this.projectService.updateProject(projectId, { workspaceId }, user);
  }
}

module.exports = WorkspaceService;
