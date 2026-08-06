const { escapeHtml } = require('../utils/format');

class DashboardView {
  render(state = {}) {
    const {
      userName = 'User',
      recentProjects = [],
      recentWorkspaces = []
    } = state;

    const projectList = recentProjects.length > 0
      ? recentProjects.map(p => `<li>${escapeHtml(p.name)}</li>`).join('')
      : '<li>No recent projects found.</li>';

    const workspaceList = recentWorkspaces.length > 0
      ? recentWorkspaces.map(w => `<li>${escapeHtml(w.name)}</li>`).join('')
      : '<li>No recent workspaces found.</li>';

    return `
      <div class="dashboard-view">
        <h2>Welcome to the Dashboard, ${escapeHtml(userName)}</h2>
        <section class="overview">
          <div class="recent-projects">
            <h3>Recent Projects</h3>
            <ul>${projectList}</ul>
          </div>
          <div class="recent-workspaces">
            <h3>Recent Workspaces</h3>
            <ul>${workspaceList}</ul>
          </div>
        </section>
      </div>
    `;
  }
}

module.exports = DashboardView;
