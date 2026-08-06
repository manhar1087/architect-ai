const BaseRepository = require('./baseRepository');

class UserRepository extends BaseRepository {
  constructor(dataDirectory) {
    super('users', dataDirectory);
  }

  async findByUsername(username) {
    const users = await this.findAll();
    return users.find(u => u.username === username) || null;
  }
}

module.exports = UserRepository;
