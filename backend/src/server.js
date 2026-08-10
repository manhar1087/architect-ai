/**
 * Minimal HTTP Server for API Testing and Regression
 * Note: Uses native http module to avoid introducing frameworks.
 */
const http = require('http');
const { URL } = require('url');
const { healthCheckHandler } = require('./api/health');
const errorMiddleware = require('./middleware/errorMiddleware');
const { createAuthMiddleware } = require('./auth/authMiddleware');
const SessionManager = require('./auth/sessionManager');

// DI Setup
const RequirementRepository = require('./repositories/requirementRepository');
const FindingRepository = require('./repositories/findingRepository');
const ClarificationRepository = require('./repositories/clarificationRepository');
const TraceabilityRepository = require('./repositories/traceabilityRepository');
const MockAIProvider = require('./ai/mockProvider');

const RequirementService = require('./services/requirementService');
const ArchitectureReadinessService = require('./services/architectureReadinessService');
const createRequirementRouter = require('./api/requirements');

const sessionManager = new SessionManager(process.env.JWT_SECRET || 'fallback-secret-for-tests');
const authMiddleware = createAuthMiddleware(sessionManager);

const reqRepo = new RequirementRepository();
const findRepo = new FindingRepository();
const clarRepo = new ClarificationRepository();
const traceRepo = new TraceabilityRepository();
const aiProvider = new MockAIProvider();

const ProjectRepository = require('./repositories/projectRepository');
const WorkspaceRepository = require('./repositories/workspaceRepository');
const ProjectService = require('./services/projectService');
const WorkspaceService = require('./services/workspaceService');

const projRepo = new ProjectRepository();
const projService = new ProjectService(projRepo);
const wsRepo = new WorkspaceRepository();
const wsService = new WorkspaceService(wsRepo, projRepo);

const reqService = new RequirementService(reqRepo, findRepo, clarRepo, traceRepo, aiProvider);
const archService = new ArchitectureReadinessService(reqRepo, findRepo, clarRepo, aiProvider);
const requirementRouter = createRequirementRouter(reqService, archService, projService, wsService);


const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (urlObj.pathname === '/health' && req.method === 'GET') {
      return healthCheckHandler(req, res);
    }

    // Stub route for testing error middleware regressions
    if (urlObj.pathname === '/trigger-error') {
      throw new Error('Forbidden: Simulated access denied');
    }

    if (urlObj.pathname.startsWith('/api/requirements')) {
       // Apply Auth Middleware
       await new Promise((resolve, reject) => {
         authMiddleware(req, res, (err) => {
           if (err) reject(err);
           else resolve();
         });
       });

       return await requirementRouter(req, res, urlObj);
    }

    // 404 Route
    throw new Error('Not found: Unknown endpoint');

  } catch (error) {
    // Process through the standard error middleware
    errorMiddleware(error, req, res);
  }
});

module.exports = server;
