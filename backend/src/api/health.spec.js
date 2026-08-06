const test = require('node:test');
const assert = require('node:assert');
const { healthCheckHandler } = require('./health');

test('Health Check API', async (t) => {
  class MockResponse {
    constructor() {
      this.statusCode = 0;
      this.headers = {};
      this.body = '';
    }
    setHeader(name, value) {
      this.headers[name] = value;
    }
    end(data) {
      this.body = data;
    }
  }

  await t.test('healthCheckHandler returns 200 OK with correct payload structure', () => {
    const req = {};
    const res = new MockResponse();

    healthCheckHandler(req, res);

    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.headers['Content-Type'], 'application/json');

    const body = JSON.parse(res.body);
    assert.strictEqual(body.status, 'ok');
    assert.strictEqual(body.dependencies.database, 'ok');
    assert.ok(body.timestamp);
    assert.ok(typeof body.uptime === 'number');
    assert.ok(body.memory.rss > 0);
  });
});
