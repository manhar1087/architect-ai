class Router {
  constructor(authManager) {
    this.authManager = authManager;
    this.routes = [];
    this.currentRoute = null;
  }

  addRoute(path, isProtected, handler) {
    this.routes.push({ path, isProtected, handler });
  }

  guardRoute(routePath) {
    const route = this.routes.find(r => r.path === routePath);
    if (!route) {
      return { allowed: false, redirect: '/404', reason: 'Route not found' };
    }

    if (route.isProtected && !this.authManager.isAuthenticated()) {
      return { allowed: false, redirect: '/login', reason: 'Unauthorized' };
    }

    return { allowed: true, route };
  }

  navigate(path) {
    const guardResult = this.guardRoute(path);
    if (guardResult.allowed) {
      this.currentRoute = guardResult.route;
      if (this.currentRoute.handler) {
        this.currentRoute.handler();
      }
      return { success: true, path };
    } else {
      // Return the result of the redirection so we get the ultimate path
      return this.navigate(guardResult.redirect);
    }
  }
}

module.exports = Router;
