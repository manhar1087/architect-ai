const { escapeHtml } = require('../utils/format');

class ProjectView {
  renderList(projects = []) {
    const listHtml = projects.length > 0
      ? projects.map(p => `
          <li class="project-item" data-id="${escapeHtml(p.id)}">
            <strong>${escapeHtml(p.name)}</strong> - ${escapeHtml(p.description) || 'No description'}
            <button class="btn-edit">Edit</button>
            <button class="btn-delete">Delete</button>
          </li>
        `).join('')
      : '<p>No projects available.</p>';

    return `
      <div class="project-list-view">
        <h2>Projects</h2>
        <button class="btn-create">Create New Project</button>
        <ul>${listHtml}</ul>
      </div>
    `;
  }

  renderForm(project = null, error = null) {
    const isEdit = !!project;
    const errorHtml = error ? `<div class="error-message">${escapeHtml(error)}</div>` : '';

    return `
      <div class="project-form-view">
        <h2>${isEdit ? 'Edit Project' : 'Create Project'}</h2>
        ${errorHtml}
        <form id="projectForm">
          ${isEdit ? `<input type="hidden" name="id" value="${escapeHtml(project.id)}" />` : ''}
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" value="${isEdit ? escapeHtml(project.name) : ''}" required />
          </div>
          <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" name="description">${isEdit && project.description ? escapeHtml(project.description) : ''}</textarea>
          </div>
          <button type="submit">${isEdit ? 'Update' : 'Create'}</button>
          <button type="button" class="btn-cancel">Cancel</button>
        </form>
      </div>
    `;
  }
}

module.exports = ProjectView;
