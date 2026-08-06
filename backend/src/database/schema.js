/**
 * In-Memory / File-backed Core Data Models
 * Represents the persistence structure for Foundation entities.
 */

class User {
  constructor({ id, username, passwordHash, passwordSalt, roles = [], createdAt = Date.now() }) {
    this.id = id;
    this.username = username;
    this.passwordHash = passwordHash;
    this.passwordSalt = passwordSalt;
    this.roles = roles;
    this.createdAt = createdAt;
  }
}

class Project {
  constructor({ id, name, description = '', ownerId, workspaceId = null, createdAt = Date.now() }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.ownerId = ownerId;
    this.workspaceId = workspaceId;
    this.createdAt = createdAt;
  }
}

class Workspace {
  constructor({ id, name, ownerId, createdAt = Date.now() }) {
    this.id = id;
    this.name = name;
    this.ownerId = ownerId;
    this.createdAt = createdAt;
  }
}

class Setting {
  constructor({ id, key, value, userId = null, updatedAt = Date.now() }) {
    this.id = id;
    this.key = key;
    this.value = value;
    this.userId = userId; // null means global setting
    this.updatedAt = updatedAt;
  }
}

class FileMetadata {
  constructor({ id, filename, path, size, mimeType, uploaderId, projectId = null, workspaceId = null, uploadedAt = Date.now() }) {
    this.id = id;
    this.filename = filename;
    this.path = path;
    this.size = size;
    this.mimeType = mimeType;
    this.uploaderId = uploaderId;
    this.projectId = projectId;
    this.workspaceId = workspaceId;
    this.uploadedAt = uploadedAt;
  }
}

module.exports = {
  User,
  Project,
  Workspace,
  Setting,
  FileMetadata
};
