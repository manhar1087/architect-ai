const test = require('node:test');
const assert = require('node:assert');
const Logger = require('./logger');

test('Logger', async (t) => {
  let output;
  const originalInfo = console.info;

  t.beforeEach(() => {
    output = '';
    console.info = (msg) => { output = msg; };
  });

  t.afterEach(() => {
    console.info = originalInfo;
  });

  await t.test('formats info message correctly', () => {
    Logger.info('App started', { port: 3000 });
    const parsed = JSON.parse(output);

    assert.strictEqual(parsed.level, 'INFO');
    assert.strictEqual(parsed.message, 'App started');
    assert.strictEqual(parsed.port, 3000);
    assert.ok(parsed.timestamp);
  });

  await t.test('strips sensitive context data', () => {
    Logger.info('User login', { username: 'alice', password: 'secret123', token: 'jwt-abc' });
    const parsed = JSON.parse(output);

    assert.strictEqual(parsed.username, 'alice');
    assert.strictEqual(parsed.password, undefined);
    assert.strictEqual(parsed.token, undefined);
  });
});
