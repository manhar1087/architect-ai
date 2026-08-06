/**
 * Health Check API Handler
 * Returns application readiness and liveness information.
 */

function healthCheckHandler(req, res) {
  const uptime = process.uptime();
  const memoryUsage = process.memoryUsage();

  const healthResponse = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: Math.floor(uptime),
    memory: {
      rss: memoryUsage.rss,
      heapTotal: memoryUsage.heapTotal,
      heapUsed: memoryUsage.heapUsed,
    },
    dependencies: {
      database: 'ok' // Stub for Phase 1 file-backed DB
    }
  };

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(healthResponse));
}

module.exports = { healthCheckHandler };
