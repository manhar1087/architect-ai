const BaseRepository = require('./baseRepository');
const crypto = require('crypto');

class TraceabilityRepository extends BaseRepository {
  constructor() {
    super('traceability_links.json');
  }

  async create(data) {
    const item = {
      id: crypto.randomUUID(),
      ...data, // e.g. sourceId, targetId, relationType ('DERIVED_FROM', 'REFINED_TO', 'CLARIFIES')
      createdAt: new Date().toISOString()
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
}

module.exports = TraceabilityRepository;