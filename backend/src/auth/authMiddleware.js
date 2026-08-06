/**
 * Authentication Middleware Factory
 * Returns an HTTP middleware function that extracts and verifies a session token.
 */
function createAuthMiddleware(sessionManager) {
  return function authMiddleware(req, res, next) {
    // Standard middleware pattern, but without explicitly importing external router libraries
    try {
      let token = null;

      // 1. Try to extract from Authorization header (Bearer token)
      const authHeader = req.headers && req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
      // 2. Fallback to extracting from cookies if present
      else if (req.headers && req.headers.cookie) {
        // Very basic cookie parsing for our generic "architect_session" cookie
        const cookies = req.headers.cookie.split(';');
        for (const cookie of cookies) {
          const [name, value] = cookie.trim().split('=');
          if (name === 'architect_session') {
            token = value;
            break;
          }
        }
      }

      if (!token) {
        // Format common error response
        if (res && res.status && res.json) {
          return res.status(401).json({ error: 'Unauthorized: No token provided' });
        } else {
          // If native http ServerResponse
          res.statusCode = 401;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Unauthorized: No token provided' }));
          return;
        }
      }

      // Verify token
      const payload = sessionManager.verifyToken(token);

      // Attach user context to request
      req.user = payload;

      // Proceed to next middleware/handler
      if (next) {
        next();
      }
    } catch (error) {
      // Handle invalid or expired tokens
      if (res && res.status && res.json) {
        return res.status(401).json({ error: `Unauthorized: ${error.message}` });
      } else {
        res.statusCode = 401;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: `Unauthorized: ${error.message}` }));
      }
    }
  };
}

module.exports = {
  createAuthMiddleware
};
