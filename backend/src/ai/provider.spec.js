const test = require('node:test');
const assert = require('node:assert');
const AIProvider = require('./provider');
const MockAIProvider = require('./mockProvider');
const AppError = require('../errors/AppError');

test('AI Provider', async (t) => {
  await t.test('Base AIProvider should throw if methods are not implemented', async () => {
    const provider = new AIProvider();
    await assert.rejects(
      async () => await provider.structureRequirements('test'),
      (err) => err instanceof AppError && err.type === 'INTERNAL_ERROR'
    );
  });

  await t.test('MockProvider should return deterministic structured requirements', async () => {
    const provider = new MockAIProvider();
    const reqs = await provider.structureRequirements('System must be fast');
    assert.strictEqual(reqs.length, 1);
    assert.strictEqual(reqs[0].type, 'NON_FUNCTIONAL');
    assert.strictEqual(reqs[0].isAiGenerated, true);
  });

  await t.test('MockProvider should safely fail if failNext is true', async () => {
    const provider = new MockAIProvider({ failNext: true });
    await assert.rejects(
      async () => await provider.structureRequirements('test'),
      /AI Provider failure simulated/
    );
  });
});