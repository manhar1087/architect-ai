const BaseRepository = require('./baseRepository');

class FileRepository extends BaseRepository {
  constructor(dataDirectory) {
    super('files', dataDirectory);
  }

  async findByUploaderId(uploaderId) {
    const files = await this.findAll();
    return files.filter(f => f.uploaderId === uploaderId);
  }
}

module.exports = FileRepository;
