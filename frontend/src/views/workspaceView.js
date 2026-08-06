const { escapeHtml } = require('../utils/format');

class WorkspaceView {
  renderList(workspaces = []) {
    const listHtml = workspaces.length > 0
      ? workspaces.map(w => `
          <li class="workspace-item" data-id="${escapeHtml(w.id)}">
            <strong>${escapeHtml(w.name)}</strong>
            <button class="btn-edit">Edit</button>
            <button class="btn-delete">Delete</button>
            <button class="btn-associate">Associate Project</button>
          </li>
        `).join('')
      : '<p>No workspaces available.</p>';

    return `
      <div class="workspace-list-view">
        <h2>Workspaces</h2>
        <button class="btn-create">Create New Workspace</button>
        <ul>${listHtml}</ul>
      </div>
    `;
  }

  renderForm(workspace = null, error = null) {
    const isEdit = !!workspace;
    const errorHtml = error ? `<div class="error-message">${escapeHtml(error)}</div>` : '';

    return `
      <div class="workspace-form-view">
        <h2>${isEdit ? 'Edit Workspace' : 'Create Workspace'}</h2>
        ${errorHtml}
        <form id="workspaceForm">
          ${isEdit ? `<input type="hidden" name="id" value="${escapeHtml(workspace.id)}" />` : ''}
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" value="${isEdit ? escapeHtml(workspace.name) : ''}" required />
          </div>
          <button type="submit">${isEdit ? 'Update' : 'Create'}</button>
          <button type="button" class="btn-cancel">Cancel</button>
        </form>
      </div>
    `;
  }
}

module.exports = WorkspaceView;
