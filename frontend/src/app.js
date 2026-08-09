const AuthManager = require('./auth');
const Router = require('./router');

class AppShell {
  constructor() {
    this.auth = new AuthManager();
    this.router = new Router(this.auth);

    this.setupRoutes();
  }

  setupRoutes() {
    // We bind string returns from views to demonstrate route rendering

    this.router.addRoute('/login', false, () => {
      return '<div class="login">Login View</div>';
    });

    this.router.addRoute('/404', false, () => {
      return '<div class="404">Not Found View</div>';
    });

    this.router.addRoute('/dashboard', true, () => {
      return '<div class="dashboard">Dashboard View</div>';
    });

    this.router.addRoute('/projects', true, () => {
      return '<div class="projects">Projects View</div>';
    });

    this.router.addRoute('/workspaces', true, () => {
      return '<div class="workspaces">Workspaces View</div>';
    });

    this.router.addRoute('/settings', true, () => {
      return '<div class="settings">Settings View</div>';
    });

    this.router.addRoute('/upload', true, () => {
      return '<div class="upload">Upload View</div>';
    });

    const RequirementsView = require('./views/requirementsView');
    this.requirementsView = new RequirementsView();

    this.router.addRoute('/requirements', true, () => {
      // In a real application, state would be managed or passed via router params
      // For testing, we mock minimal state
      return this.requirementsView.render({ projectId: 'mock-proj', workspaceId: 'mock-ws' });
    });
  }

  renderShell(innerContentHtml) {
    const nav = this.auth.isAuthenticated()
      ? `<nav>
          <a href="/dashboard">Dashboard</a>
          <a href="/projects">Projects</a>
          <a href="/workspaces">Workspaces</a>
          <a href="/settings">Settings</a>
          <a href="/upload">Upload</a>
          <a href="/requirements">Requirements</a>
         </nav>`
      : `<nav><a href="/login">Login</a></nav>`;

    return `
      <div class="app-shell">
        <header>
          <h1>Architect AI</h1>
          ${nav}
        </header>
        <main>
          ${innerContentHtml || ''}
        </main>
      </div>
    `;
  }

  start(initialRoute = '/dashboard') {
    const result = this.router.navigate(initialRoute);
    let innerHtml = '';

    // In our simplistic router, handler might return html
    if (this.router.currentRoute && this.router.currentRoute.handler) {
      innerHtml = this.router.currentRoute.handler();
    }

    return {
      navigation: result,
      html: this.renderShell(innerHtml)
    };
  }
}

module.exports = AppShell;
