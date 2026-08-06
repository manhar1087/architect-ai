const fs = require('fs');
const path = require('path');
const { User, Project, Workspace, Setting, FileMetadata } = require('./schema');

class Migration {
  constructor(dataDirectory = path.join(__dirname, '../../data')) {
    this.dataDirectory = dataDirectory;
    this.store = {
      users: [],
      projects: [],
      workspaces: [],
      settings: [],
      files: []
    };
  }

  /**
   * Initializes the database directory and files.
   * If it's a fresh initialization, applies a default schema/seed.
   */
  initDB() {
    if (!fs.existsSync(this.dataDirectory)) {
      fs.mkdirSync(this.dataDirectory, { recursive: true });
    }

    const dbFilePath = path.join(this.dataDirectory, 'store.json');

    if (!fs.existsSync(dbFilePath)) {
      // Initialize with empty collections and a default global setting
      this.store.settings.push(new Setting({
        id: '1',
        key: 'theme',
        value: 'light',
        userId: null
      }));

      this.persistStore(dbFilePath);
      return { status: 'initialized', store: this.store };
    } else {
      // Load existing
      const data = fs.readFileSync(dbFilePath, 'utf-8');
      this.store = JSON.parse(data);
      return { status: 'loaded', store: this.store };
    }
  }

  persistStore(dbFilePath) {
    fs.writeFileSync(dbFilePath, JSON.stringify(this.store, null, 2), 'utf-8');
  }
}

module.exports = Migration;
