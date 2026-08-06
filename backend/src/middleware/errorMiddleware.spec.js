const test = require('node:test');
const assert = require('node:assert');
const AppError = require('../errors/AppError');
const errorMiddleware = require('./errorMiddleware');

test('Error Middleware and Standardization', async (t) => {
  // Mock response object
  class MockResponse {
    constructor() {
      this.statusCode = 200;
      this.headers = {};
      this.body = '';
    }
    status(code) {
      this.statusCode = code;
      return this;
    }
    json(data) {
      this.body = JSON.stringify(data);
      return this;
    }
    setHeader(name, value) {
      this.headers[name] = value;
    }
    end(data) {
      this.body = data;
    }
  }

  await t.test('handles explicit AppError correctly', () => {
    const err = AppError.validation('Invalid input data');
    const req = {};
    const res = new MockResponse();

    errorMiddleware(err, req, res, null);

    assert.strictEqual(res.statusCode, 400);
    const body = JSON.parse(res.body);
    assert.strictEqual(body.error.type, 'VALIDATION_ERROR');
    assert.strictEqual(body.error.message, 'Invalid input data');
  });

  await t.test('maps native "forbidden" error to 403 AppError', () => {
    const err = new Error('Forbidden: You do not have access');
    const req = {};
    const res = new MockResponse();

    errorMiddleware(err, req, res, null);

    assert.strictEqual(res.statusCode, 403);
    const body = JSON.parse(res.body);
    assert.strictEqual(body.error.type, 'FORBIDDEN_ERROR');
    assert.strictEqual(body.error.message, 'Forbidden: You do not have access');
  });

  await t.test('maps native "not found" error to 404 AppError', () => {
    const err = new Error('Workspace not found');
    const req = {};
    const res = new MockResponse();

    errorMiddleware(err, req, res, null);

    assert.strictEqual(res.statusCode, 404);
    const body = JSON.parse(res.body);
    assert.strictEqual(body.error.type, 'NOT_FOUND');
  });

  await t.test('masks generic unhandled errors as 500 without exposing sensitive details', () => {
    const err = new Error('Database connection failed due to wrong password "secret123"');
    const req = {};
    const res = new MockResponse();

    errorMiddleware(err, req, res, null);

    assert.strictEqual(res.statusCode, 500);
    const body = JSON.parse(res.body);
    assert.strictEqual(body.error.type, 'INTERNAL_ERROR');
    assert.strictEqual(body.error.message, 'An unexpected error occurred');
    assert.strictEqual(body.error.message.includes('secret123'), false);
  });
});
