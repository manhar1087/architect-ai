/**
 * Authorization Guard Middleware
 * Returns HTTP middleware functions to enforce role-based access control.
 */

/**
 * Ensures the authenticated user has the specified role.
 * Assumes `req.user` is already populated by authMiddleware.
 */
function requireRole(requiredRole) {
  return function (req, res, next) {
    if (!req.user) {
      if (res && res.status && res.json) {
        return res.status(401).json({ error: 'Unauthorized: User not authenticated' });
      } else {
        res.statusCode = 401;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Unauthorized: User not authenticated' }));
        return;
      }
    }

    const roles = req.user.roles || [];
    if (!roles.includes(requiredRole)) {
      if (res && res.status && res.json) {
        return res.status(403).json({ error: 'Forbidden: Insufficient privileges' });
      } else {
        res.statusCode = 403;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Forbidden: Insufficient privileges' }));
        return;
      }
    }

    if (next) {
      next();
    }
  };
}

/**
 * Ensures the authenticated user has at least one of the specified roles.
 * Assumes `req.user` is already populated by authMiddleware.
 */
function requireAnyRole(allowedRoles) {
  return function (req, res, next) {
    if (!req.user) {
      if (res && res.status && res.json) {
        return res.status(401).json({ error: 'Unauthorized: User not authenticated' });
      } else {
        res.statusCode = 401;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Unauthorized: User not authenticated' }));
        return;
      }
    }

    const roles = req.user.roles || [];
    const hasRole = roles.some(role => allowedRoles.includes(role));

    if (!hasRole) {
      if (res && res.status && res.json) {
        return res.status(403).json({ error: 'Forbidden: Insufficient privileges' });
      } else {
        res.statusCode = 403;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Forbidden: Insufficient privileges' }));
        return;
      }
    }

    if (next) {
      next();
    }
  };
}

module.exports = {
  requireRole,
  requireAnyRole
};
