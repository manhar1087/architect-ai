const fs = require('fs');
const path = require('path');

/**
 * Base Repository for JSON file-backed data store
 */
class BaseRepository {
  constructor(collectionName, dataDirectory = path.join(__dirname, '../../data')) {
    this.collectionName = collectionName;
    this.dbFilePath = path.join(dataDirectory, 'store.json');
  }

  _readStore() {
    if (!fs.existsSync(this.dbFilePath)) {
      return { [this.collectionName]: [] };
    }
    const data = fs.readFileSync(this.dbFilePath, 'utf-8');
    return JSON.parse(data);
  }

  _writeStore(store) {
    fs.writeFileSync(this.dbFilePath, JSON.stringify(store, null, 2), 'utf-8');
  }

  async findAll() {
    const store = this._readStore();
    return store[this.collectionName] || [];
  }

  async findById(id) {
    const items = await this.findAll();
    return items.find(item => item.id === id) || null;
  }

  async create(item) {
    const store = this._readStore();
    if (!store[this.collectionName]) {
      store[this.collectionName] = [];
    }
    store[this.collectionName].push(item);
    this._writeStore(store);
    return item;
  }

  async update(id, updates) {
    const store = this._readStore();
    const collection = store[this.collectionName] || [];
    const index = collection.findIndex(item => item.id === id);
    if (index === -1) return null;

    collection[index] = { ...collection[index], ...updates };
    this._writeStore(store);
    return collection[index];
  }

  async delete(id) {
    const store = this._readStore();
    const collection = store[this.collectionName] || [];
    const index = collection.findIndex(item => item.id === id);
    if (index === -1) return false;

    collection.splice(index, 1);
    this._writeStore(store);
    return true;
  }
}

module.exports = BaseRepository;
