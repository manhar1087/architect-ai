const BaseRepository = require('./baseRepository');

class ProjectRepository extends BaseRepository {
  constructor(dataDirectory) {
    super('projects', dataDirectory);
  }

  async findByOwnerId(ownerId) {
    const projects = await this.findAll();
    return projects.filter(p => p.ownerId === ownerId);
  }
}

module.exports = ProjectRepository;
