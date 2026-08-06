const test = require('node:test');
const assert = require('node:assert');
const server = require('../../backend/src/server');

test('API and Regression Testing', async (t) => {
  let serverInstance;
  let port;

  t.beforeEach(async () => {
    return new Promise((resolve) => {
      serverInstance = server.listen(0, () => {
        port = serverInstance.address().port;
        resolve();
      });
    });
  });

  t.afterEach(() => {
    serverInstance.close();
  });

  await t.test('GET /health returns 200 OK and valid JSON', async () => {
    const res = await fetch(`http://localhost:${port}/health`);
    assert.strictEqual(res.status, 200);

    const body = await res.json();
    assert.strictEqual(body.status, 'ok');
    // uptime can be 0 depending on the test runner speed. Use >= 0 instead of .ok()
    assert.ok(body.uptime >= 0);
  });

  await t.test('GET /trigger-error verifies errorMiddleware regression mapping (403 Forbidden)', async () => {
    const res = await fetch(`http://localhost:${port}/trigger-error`);
    assert.strictEqual(res.status, 403);

    const body = await res.json();
    assert.strictEqual(body.error.type, 'FORBIDDEN_ERROR');
    assert.strictEqual(body.error.message, 'Forbidden: Simulated access denied');
  });

  await t.test('GET /unknown verifies 404 behavior', async () => {
    const res = await fetch(`http://localhost:${port}/unknown`);
    assert.strictEqual(res.status, 404);

    const body = await res.json();
    assert.strictEqual(body.error.type, 'NOT_FOUND');
    assert.strictEqual(body.error.message, 'Not found: Unknown endpoint');
  });
});
