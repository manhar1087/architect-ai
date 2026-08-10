const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const server = require('../server');
const fs = require('fs/promises');
const path = require('path');
const SessionManager = require('../auth/sessionManager');

test('Requirements API Integration', async (t) => {
  let instance;
  let port;

  const dbPath = path.join(__dirname, '../../data/store.json');

  const cleanDb = async () => {
    try {
      await fs.writeFile(dbPath, '{}');
    } catch (e) {
        // ignore
    }
  };

  const generateToken = (payload) => {
     // Use the built-in SessionManager from Phase 1 to generate token
     const sessionManager = new SessionManager(process.env.JWT_SECRET || 'fallback-secret-for-tests');
     return sessionManager.generateToken(payload);
  };

  t.before(async () => {
    await cleanDb();

    // Seed data
    const store = {
       'users': [{ id: 'u1', username: 'testuser', roles: ['ADMIN'] }],
       'projects': [{ id: 'p1', name: 'Test Project', ownerId: 'u1' }],
       'workspaces': [{ id: 'w1', name: 'Test Workspace', projectId: 'p1' }]
    };
    await fs.writeFile(dbPath, JSON.stringify(store));

    instance = server.listen(0);
    port = instance.address().port;
  });

  t.after(async () => {
    instance.close();
    await cleanDb();
  });

  const request = (method, path, body = null, token = null) => {
    return new Promise((resolve) => {
      const options = {
        hostname: 'localhost',
        port,
        path,
        method,
        headers: {
            'Content-Type': 'application/json'
        }
      };
      if (token) {
          options.headers['Authorization'] = `Bearer ${token}`;
      }
      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
           try {
               resolve({ status: res.statusCode, body: JSON.parse(data) });
           } catch (e) {
               resolve({ status: res.statusCode, body: data });
           }
        });
      });
      if (body) req.write(JSON.stringify(body));
      req.end();
    });
  };

  await t.test('POST /api/requirements - Should reject without auth', async () => {
      const res = await request('POST', '/api/requirements', { projectId: 'p1', workspaceId: 'w1', text: 'test' });
      assert.strictEqual(res.status, 401);
  });

  await t.test('POST /api/requirements - Should create with auth', async () => {
      const token = generateToken({ id: 'u1', username: 'testuser', roles: ['ADMIN'] });

      const res = await request('POST', '/api/requirements', { projectId: 'p1', workspaceId: 'w1', text: 'test' }, token);

      if (res.status !== 201) console.log(res.body);

      assert.strictEqual(res.status, 201);
      assert.strictEqual(res.body.originalInput, 'test');
  });

  await t.test('POST /api/requirements/analyze - Should analyze', async () => {
      const token = generateToken({ id: 'u1', username: 'testuser', roles: ['ADMIN'] });
      const res = await request('POST', '/api/requirements/analyze', { projectId: 'p1', workspaceId: 'w1' }, token);

      assert.strictEqual(res.status, 200);
      assert.ok(res.body.findings);
      assert.ok(res.body.clarifications);
  });

  await t.test('GET /api/requirements/contract - Should generate contract', async () => {
      const token = generateToken({ id: 'u1', username: 'testuser', roles: ['ADMIN'] });
      const res = await request('GET', '/api/requirements/contract?projectId=p1&workspaceId=w1', null, token);

      assert.strictEqual(res.status, 200);
      assert.ok(res.body.contract);
  });
});