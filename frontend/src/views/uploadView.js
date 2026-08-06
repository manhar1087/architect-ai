const { escapeHtml } = require('../utils/format');

class UploadView {
  render(state = {}) {
    const {
      projects = [],
      workspaces = [],
      error = null,
      successMsg = null,
      isUploading = false
    } = state;

    const errorHtml = error ? `<div class="error-message">${escapeHtml(error)}</div>` : '';
    const successHtml = successMsg ? `<div class="success-message">${escapeHtml(successMsg)}</div>` : '';

    const projectOptions = projects.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join('');
    const workspaceOptions = workspaces.map(w => `<option value="${escapeHtml(w.id)}">${escapeHtml(w.name)}</option>`).join('');

    return `
      <div class="upload-view">
        <h2>Upload Architecture File</h2>
        ${errorHtml}
        ${successHtml}

        <form id="uploadForm" enctype="multipart/form-data">
          <div class="form-group">
            <label for="file">Select File</label>
            <input type="file" id="file" name="file" required ${isUploading ? 'disabled' : ''} />
            <small>Supported formats: PNG, JPEG, PDF, JSON, Markdown (Max 10MB)</small>
          </div>

          <div class="form-group">
            <label for="projectId">Associate with Project (Optional)</label>
            <select id="projectId" name="projectId" ${isUploading ? 'disabled' : ''}>
              <option value="">-- None --</option>
              ${projectOptions}
            </select>
          </div>

          <div class="form-group">
            <label for="workspaceId">Associate with Workspace (Optional)</label>
            <select id="workspaceId" name="workspaceId" ${isUploading ? 'disabled' : ''}>
              <option value="">-- None --</option>
              ${workspaceOptions}
            </select>
          </div>

          <button type="submit" ${isUploading ? 'disabled' : ''}>
            ${isUploading ? 'Uploading...' : 'Upload File'}
          </button>
        </form>
      </div>
    `;
  }
}

module.exports = UploadView;
