const test = require('node:test');
const assert = require('node:assert');
const RequirementService = require('./requirementService');
const RequirementRepository = require('../repositories/requirementRepository');
const FindingRepository = require('../repositories/findingRepository');
const ClarificationRepository = require('../repositories/clarificationRepository');
const TraceabilityRepository = require('../repositories/traceabilityRepository');
const MockAIProvider = require('../ai/mockProvider');

// Helper mock repo classes for isolated unit tests without fs
class MockRequirementRepo extends RequirementRepository {
    constructor() { super(); this.data = []; }
    async create(d) { d.id = 'req-1'; d.status = d.status || 'ORIGINAL_INPUT'; this.data.push(d); return d; }
    async findById(id) { return this.data.find(d => d.id === id) || null; }
    async update(id, u) {
        const i = this.data.findIndex(d => d.id === id);
        this.data[i] = { ...this.data[i], ...u };
        return this.data[i];
    }
    async find(q) { return this.data.filter(d => d.projectId === q.projectId); }
}
class MockFindingRepo extends FindingRepository {
    constructor() { super(); this.data = []; }
    async create(d) { d.id = 'fnd-1'; this.data.push(d); return d; }
    async find(q) { return this.data; }
}
class MockClarificationRepo extends ClarificationRepository {
    constructor() { super(); this.data = []; }
    async create(d) { d.id = 'clr-1'; this.data.push(d); return d; }
    async find(q) { return this.data; }
    async findById(id) { return this.data.find(d => d.id === id); }
    async update(id, u) {
        const i = this.data.findIndex(d => d.id === id);
        this.data[i] = { ...this.data[i], ...u };
        return this.data[i];
    }
}
class MockTraceabilityRepo extends TraceabilityRepository {
    constructor() { super(); this.data = []; }
    async create(d) { d.id = 'trc-1'; this.data.push(d); return d; }
}

test('RequirementService', async (t) => {
    const reqRepo = new MockRequirementRepo();
    const findRepo = new MockFindingRepo();
    const clarRepo = new MockClarificationRepo();
    const traceRepo = new MockTraceabilityRepo();
    const aiProv = new MockAIProvider();

    const service = new RequirementService(reqRepo, findRepo, clarRepo, traceRepo, aiProv);

    await t.test('Should ingest requirement', async () => {
        const req = await service.ingest('p1', 'w1', 'must be fast');
        assert.strictEqual(req.originalInput, 'must be fast');
        assert.strictEqual(req.projectId, 'p1');
    });

    await t.test('Should structure requirement', async () => {
        const structures = await service.structure('req-1');
        assert.strictEqual(structures.length, 1);
        assert.strictEqual(structures[0].type, 'NON_FUNCTIONAL');
        assert.strictEqual(structures[0].status, 'STRUCTURED');
    });

    await t.test('Should detect issues deterministically (GAP)', async () => {
        const findings = await service.detectIssues('p1', 'w1');
        assert.ok(findings.some(f => f.type === 'GAP'));
        assert.ok(findings.some(f => f.type === 'INFO')); // from mock ai
    });

    await t.test('Should generate clarifications', async () => {
        const clars = await service.generateClarifications('p1', 'w1');
        assert.strictEqual(clars.length, 2); // 1 gap, 1 ai info
        assert.strictEqual(clars[0].question, 'Can you clarify this finding?');
    });

    await t.test('Should refine requirement', async () => {
        const updated = await service.refineRequirement('req-1', 'clr-1', 'Updated text', true);
        assert.strictEqual(updated.status, 'REFINED');
        assert.strictEqual(updated.text, 'Updated text');
        assert.strictEqual(updated.isUserConfirmed, true);
    });
});