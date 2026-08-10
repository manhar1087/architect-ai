const BaseRepository = require('../repositories/baseRepository');
const { Requirement } = require('../domain/requirement');

class RequirementRepository extends BaseRepository {
  constructor() {
    super('requirements.json');
  }

  /**
   * Override create to ensure we're storing a Requirement model structure
   */
  async create(data) {
    const requirement = new Requirement(data);
    return super.create(requirement.toJSON());
  }

  /**
   * Override update to preserve read-only model logic where applicable
   * and ensure structure
   */
  async find(query) {
    const all = await super.findAll();
    return all.filter(item => {
      for (const [key, value] of Object.entries(query)) {
        if (item[key] !== value) return false;
      }
      return true;
    }).map(item => new Requirement(item));
  }

  async findById(id) {
    const item = await super.findById(id);
    return item ? new Requirement(item) : null;
  }

  async update(id, updates) {
    const existing = await super.findById(id);
    if (!existing) return null;

    // We instantiate to validate state transitions if updates contain a status change
    const model = new Requirement(existing);

    if (updates.status && updates.status !== model.status) {
      model.transitionTo(updates.status);
    }

    // Apply other updates
    Object.assign(model, updates, {
      status: model.status, // Preserve transition logic
      id: model.id,
      createdAt: model.createdAt,
      traceability: model.traceability // Preserve history
    });

    model.updatedAt = new Date().toISOString();

    return super.update(id, model.toJSON());
  }
}

module.exports = RequirementRepository;