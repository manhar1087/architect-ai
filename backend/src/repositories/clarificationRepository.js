const BaseRepository = require('./baseRepository');
const crypto = require('crypto');

class ClarificationRepository extends BaseRepository {
  constructor() {
    super('clarifications.json');
  }

  async create(data) {
    const item = {
      id: crypto.randomUUID(),
      status: 'OPEN', // OPEN, RESOLVED
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return super.create(item);
  }

  async find(query) {
    const all = await super.findAll();
    return all.filter(item => {
      for (const [key, value] of Object.entries(query)) {
        if (item[key] !== value) return false;
      }
      return true;
    });
  }

  async update(id, updates) {
     updates.updatedAt = new Date().toISOString();
     return super.update(id, updates);
  }
}

module.exports = ClarificationRepository;