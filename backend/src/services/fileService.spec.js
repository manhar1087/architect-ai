const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const FileRepository = require('../repositories/fileRepository');
const FileService = require('./fileService');

test('FileService', async (t) => {
  let tempDir;
  let fileRepository;
  let fileService;
  const user1 = { id: 'u1', username: 'alice' };

  t.beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'architect-service-test-'));
    fs.writeFileSync(path.join(tempDir, 'store.json'), JSON.stringify({ files: [] }), 'utf-8');

    fileRepository = new FileRepository(tempDir);
    // Passing null for project/workspace services since we only test isolated file logic here
    fileService = new FileService(fileRepository, null, null);
  });

  t.afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  await t.test('uploadFile succeeds for supported file', async () => {
    const fileData = {
      filename: 'architecture.png',
      mimeType: 'image/png',
      size: 1024 * 500 // 500 KB
    };
    const metadata = { projectId: 'p1' };

    const file = await fileService.uploadFile(fileData, metadata, user1);

    assert.strictEqual(file.filename, 'architecture.png');
    assert.strictEqual(file.mimeType, 'image/png');
    assert.strictEqual(file.uploaderId, 'u1');
    assert.strictEqual(file.projectId, 'p1');
    assert.match(file.path, /\/uploads\/u1\/\d+_architecture\.png/);
  });

  await t.test('uploadFile rejects unsupported mime type', async () => {
    const fileData = {
      filename: 'malware.exe',
      mimeType: 'application/x-msdownload',
      size: 1024
    };

    await assert.rejects(
      async () => await fileService.uploadFile(fileData, {}, user1),
      /Unsupported file type: application\/x-msdownload/
    );
  });

  await t.test('uploadFile rejects oversized file', async () => {
    const fileData = {
      filename: 'huge.pdf',
      mimeType: 'application/pdf',
      size: 20 * 1024 * 1024 // 20 MB
    };

    await assert.rejects(
      async () => await fileService.uploadFile(fileData, {}, user1),
      /File size exceeds maximum allowed limit/
    );
  });

  await t.test('uploadFile rejects incomplete file data', async () => {
    const fileData = { filename: 'test.png' }; // Missing size and mimeType

    await assert.rejects(
      async () => await fileService.uploadFile(fileData, {}, user1),
      /Invalid file data provided/
    );
  });

  await t.test('getFileMetadata enforces authorization', async () => {
    const fileData = { filename: 'test.png', mimeType: 'image/png', size: 100 };
    const file = await fileService.uploadFile(fileData, {}, user1);

    const fetched = await fileService.getFileMetadata(file.id, user1);
    assert.strictEqual(fetched.id, file.id);

    const user2 = { id: 'u2' };
    await assert.rejects(
      async () => await fileService.getFileMetadata(file.id, user2),
      /Forbidden: You do not have access to this file/
    );
  });
});
