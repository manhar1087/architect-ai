const BaseRepository = require('./baseRepository');

class SettingRepository extends BaseRepository {
  constructor(dataDirectory) {
    super('settings', dataDirectory);
  }

  async findByKey(key, userId = null) {
    const settings = await this.findAll();
    return settings.find(s => s.key === key && s.userId === userId) || null;
  }
}

module.exports = SettingRepository;
