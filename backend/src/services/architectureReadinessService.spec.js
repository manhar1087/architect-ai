const test = require('node:test');
const assert = require('node:assert');
const ArchitectureReadinessService = require('./architectureReadinessService');
const RequirementRepository = require('../repositories/requirementRepository');
const FindingRepository = require('../repositories/findingRepository');
const ClarificationRepository = require('../repositories/clarificationRepository');
const MockAIProvider = require('../ai/mockProvider');

class MockRequirementRepo extends RequirementRepository {
    constructor() { super(); this.data = []; }
    async find(q) { return this.data; }
    async update(id, u) {
        const i = this.data.findIndex(d => d.id === id);
        this.data[i] = { ...this.data[i], ...u };
        return this.data[i];
    }
}
class MockFindingRepo extends FindingRepository {
    constructor() { super(); this.data = []; }
    async find(q) { return this.data; }
}
class MockClarificationRepo extends ClarificationRepository {
    constructor() { super(); this.data = []; }
    async find(q) { return this.data; }
}

test('ArchitectureReadinessService', async (t) => {
    const reqRepo = new MockRequirementRepo();
    const findRepo = new MockFindingRepo();
    const clarRepo = new MockClarificationRepo();
    const aiProv = new MockAIProvider();

    const service = new ArchitectureReadinessService(reqRepo, findRepo, clarRepo, aiProv);

    // Seed data
    reqRepo.data.push({ id: 'req-1', projectId: 'p1', type: 'GOAL', status: 'CONFIRMED' });
    reqRepo.data.push({ id: 'req-2', projectId: 'p1', type: 'FUNCTIONAL', status: 'ORIGINAL_INPUT' });
    clarRepo.data.push({ id: 'clr-1', status: 'OPEN' });

    await t.test('Should identify implications', async () => {
        const impls = await service.identifyImplications('p1', 'w1');
        assert.strictEqual(impls.length, 1); // Only looks at CONFIRMED req-1
        assert.strictEqual(impls[0].requirementId, 'req-1');
        assert.strictEqual(impls[0].implication, 'Requires a database.');
        assert.strictEqual(reqRepo.data[0].architectureRelevance, 'Requires a database.');
    });

    await t.test('Should generate contract', async () => {
        const result = await service.generateContract('p1', 'w1');
        assert.strictEqual(result.metadata.totalRequirements, 2);
        assert.strictEqual(result.metadata.readyRequirements, 1);
        assert.strictEqual(result.metadata.unresolvedRequirements, 1);
        assert.strictEqual(result.metadata.openClarifications, 1);

        assert.strictEqual(result.contract.goals.length, 1);
        assert.strictEqual(result.contract.goals[0].status, 'ARCHITECTURE_READY');
        assert.strictEqual(result.contract.unresolvedItems[0].id, 'req-2');
    });
});