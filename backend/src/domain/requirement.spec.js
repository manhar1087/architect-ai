const test = require('node:test');
const assert = require('node:assert');
const { Requirement, REQUIREMENT_TYPES, REQUIREMENT_STATES, REQUIREMENT_PRIORITIES } = require('./requirement');
const AppError = require('../errors/AppError');

test('Requirement Domain Model', async (t) => {
  await t.test('Should create a valid requirement with minimum data', () => {
    const req = new Requirement({ originalInput: 'The system must load fast.' });
    assert.strictEqual(req.originalInput, 'The system must load fast.');
    assert.strictEqual(req.text, 'The system must load fast.');
    assert.strictEqual(req.type, 'UNKNOWN');
    assert.strictEqual(req.status, 'ORIGINAL_INPUT');
    assert.strictEqual(req.priority, 'UNASSIGNED');
    assert.ok(req.id);
  });

  await t.test('Should reject creation without text or input', () => {
    assert.throws(
      () => new Requirement({}),
      (err) => err instanceof AppError && err.type === 'VALIDATION_ERROR'
    );
  });

  await t.test('Should reject invalid types', () => {
    assert.throws(
      () => new Requirement({ originalInput: 'text', type: 'INVALID_TYPE' }),
      (err) => err instanceof AppError && err.type === 'VALIDATION_ERROR'
    );
  });

  await t.test('Should reject invalid states', () => {
    assert.throws(
      () => new Requirement({ originalInput: 'text', status: 'INVALID_STATE' }),
      (err) => err instanceof AppError && err.type === 'VALIDATION_ERROR'
    );
  });

  await t.test('Should reject invalid priorities', () => {
    assert.throws(
      () => new Requirement({ originalInput: 'text', priority: 'SUPER_HIGH' }),
      (err) => err instanceof AppError && err.type === 'VALIDATION_ERROR'
    );
  });

  await t.test('Should allow valid transitions', () => {
    const req = new Requirement({ originalInput: 'text' });
    req.transitionTo('EXTRACTED');
    assert.strictEqual(req.status, 'EXTRACTED');
    req.transitionTo('STRUCTURED');
    assert.strictEqual(req.status, 'STRUCTURED');
    assert.strictEqual(req.traceability.history.length, 3); // CREATED, EXTRACTED, STRUCTURED
  });

  await t.test('Should reject invalid transition to ARCHITECTURE_READY', () => {
    const req = new Requirement({ originalInput: 'text' });
    assert.throws(
      () => req.transitionTo('ARCHITECTURE_READY'),
      (err) => err instanceof AppError && err.type === 'VALIDATION_ERROR'
    );
  });

  await t.test('Should confirm and transition to CONFIRMED', () => {
    const req = new Requirement({ originalInput: 'text' });
    req.confirm();
    assert.strictEqual(req.status, 'CONFIRMED');
    assert.strictEqual(req.isUserConfirmed, true);
  });

  await t.test('Should transition to ARCHITECTURE_READY from CONFIRMED', () => {
    const req = new Requirement({ originalInput: 'text' });
    req.confirm();
    req.transitionTo('ARCHITECTURE_READY');
    assert.strictEqual(req.status, 'ARCHITECTURE_READY');
  });
});