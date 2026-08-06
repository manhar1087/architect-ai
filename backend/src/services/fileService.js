const { FileMetadata } = require('../database/schema');

class FileService {
  constructor(fileRepository, projectService = null, workspaceService = null) {
    this.fileRepository = fileRepository;
    this.projectService = projectService;
    this.workspaceService = workspaceService;

    // Defines basic allowed mime types for uploads
    this.ALLOWED_MIME_TYPES = [
      'image/png',
      'image/jpeg',
      'image/webp',
      'application/pdf',
      'application/json',
      'text/plain',
      'text/markdown'
    ];
    this.MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  }

  /**
   * Handles the upload logic, validates the file, and stores metadata.
   * `fileData` is a mock representing the uploaded file buffer/stream information.
   */
  async uploadFile(fileData, metadata, user) {
    if (!user || !user.id) {
      throw new Error('User context is required for file upload');
    }

    if (!fileData || !fileData.filename || !fileData.mimeType || !fileData.size) {
      throw new Error('Invalid file data provided');
    }

    // 1. Validation
    if (!this.ALLOWED_MIME_TYPES.includes(fileData.mimeType)) {
      throw new Error(`Unsupported file type: ${fileData.mimeType}`);
    }

    if (fileData.size > this.MAX_FILE_SIZE) {
      throw new Error(`File size exceeds maximum allowed limit of ${this.MAX_FILE_SIZE} bytes`);
    }

    // 2. Authorization/Context Checks
    if (metadata.projectId && this.projectService) {
      await this.projectService.getProject(metadata.projectId, user); // Throws if unauthorized
    }

    if (metadata.workspaceId && this.workspaceService) {
      await this.workspaceService.getWorkspace(metadata.workspaceId, user); // Throws if unauthorized
    }

    // 3. Storage
    // In a real application, we would save the file to disk/S3 here.
    // For this stub, we just simulate saving it and record the path.
    const storagePath = `/uploads/${user.id}/${Date.now()}_${fileData.filename}`;

    // 4. Metadata Persistance
    const fileRecord = new FileMetadata({
      id: `f_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      filename: fileData.filename,
      path: storagePath,
      size: fileData.size,
      mimeType: fileData.mimeType,
      uploaderId: user.id,
      projectId: metadata.projectId || null,
      workspaceId: metadata.workspaceId || null
    });

    return await this.fileRepository.create(fileRecord);
  }

  async getFileMetadata(id, user) {
    if (!user || !user.id) {
      throw new Error('User context is required to access files');
    }

    const file = await this.fileRepository.findById(id);
    if (!file) {
      throw new Error('File not found');
    }

    // Basic authorization: uploader can see it.
    // In a real app, anyone with access to the project/workspace could see it.
    if (file.uploaderId !== user.id) {
      throw new Error('Forbidden: You do not have access to this file');
    }

    return file;
  }
}

module.exports = FileService;
