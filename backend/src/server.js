/**
 * Minimal HTTP Server for API Testing and Regression
 * Note: Uses native http module to avoid introducing frameworks.
 */
const http = require('http');
const { healthCheckHandler } = require('./api/health');
const errorMiddleware = require('./middleware/errorMiddleware');

const server = http.createServer((req, res) => {
  try {
    if (req.url === '/health' && req.method === 'GET') {
      return healthCheckHandler(req, res);
    }

    // Stub route for testing error middleware regressions
    if (req.url === '/trigger-error') {
      throw new Error('Forbidden: Simulated access denied');
    }

    // 404 Route
    throw new Error('Not found: Unknown endpoint');

  } catch (error) {
    // Process through the standard error middleware
    errorMiddleware(error, req, res);
  }
});

module.exports = server;
