const BaseRepository = require('./baseRepository');

class WorkspaceRepository extends BaseRepository {
  constructor(dataDirectory) {
    super('workspaces', dataDirectory);
  }

  async findByOwnerId(ownerId) {
    const workspaces = await this.findAll();
    return workspaces.filter(w => w.ownerId === ownerId);
  }
}

module.exports = WorkspaceRepository;
