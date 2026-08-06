const { Project } = require('../database/schema');

class ProjectService {
  constructor(projectRepository) {
    this.projectRepository = projectRepository;
  }

  /**
   * Creates a new project owned by the specified user.
   */
  async createProject(data, user) {
    if (!user || !user.id) {
      throw new Error('User context is required to create a project');
    }
    if (!data || !data.name || data.name.trim() === '') {
      throw new Error('Project name is required');
    }

    const project = new Project({
      id: `p_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name: data.name.trim(),
      description: data.description || '',
      ownerId: user.id,
      workspaceId: data.workspaceId || null
    });

    return await this.projectRepository.create(project);
  }

  /**
   * Gets a project by ID, ensuring the requesting user has access.
   */
  async getProject(id, user) {
    if (!user || !user.id) {
      throw new Error('User context is required to access a project');
    }

    const project = await this.projectRepository.findById(id);
    if (!project) {
      throw new Error('Project not found');
    }

    if (project.ownerId !== user.id) {
      throw new Error('Forbidden: You do not have access to this project');
    }

    return project;
  }

  /**
   * Gets all projects owned by the requesting user.
   */
  async getUserProjects(user) {
    if (!user || !user.id) {
      throw new Error('User context is required');
    }
    return await this.projectRepository.findByOwnerId(user.id);
  }

  /**
   * Updates an existing project, ensuring the requesting user has access.
   */
  async updateProject(id, data, user) {
    // First, verify access
    const project = await this.getProject(id, user);

    const updates = {};
    if (data.name !== undefined) updates.name = data.name.trim();
    if (data.description !== undefined) updates.description = data.description;
    if (data.workspaceId !== undefined) updates.workspaceId = data.workspaceId;

    if (Object.keys(updates).length === 0) {
      return project; // Nothing to update
    }

    return await this.projectRepository.update(id, updates);
  }

  /**
   * Deletes a project, ensuring the requesting user has access.
   */
  async deleteProject(id, user) {
    // First, verify access
    await this.getProject(id, user);

    return await this.projectRepository.delete(id);
  }
}

module.exports = ProjectService;
