class AuthManager {
  constructor() {
    this.user = null;
    this.token = null;
    this.loadSession();
  }

  loadSession() {
    // In a real browser environment, we'd use localStorage or cookies.
    // For this generic vanilla JS implementation, we'll try to use global scope if available.
    if (typeof localStorage !== 'undefined') {
      const savedUser = localStorage.getItem('user');
      const savedToken = localStorage.getItem('token');
      if (savedUser && savedToken) {
        try {
          this.user = JSON.parse(savedUser);
          this.token = savedToken;
        } catch (e) {
          this.clearSession();
        }
      }
    }
  }

  clearSession() {
    this.user = null;
    this.token = null;
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  }

  login(username, token, userData = {}) {
    if (!username || !token) {
      throw new Error('Username and token are required');
    }

    this.user = { username, ...userData };
    this.token = token;

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(this.user));
      localStorage.setItem('token', this.token);
    }
    return this.user;
  }

  logout() {
    this.clearSession();
  }

  isAuthenticated() {
    return this.user !== null && this.token !== null;
  }

  getUser() {
    return this.user;
  }
}

module.exports = AuthManager;
