const AppError = require('../errors/AppError');

class ArchitectureReadinessService {
  constructor(requirementRepo, findingRepo, clarificationRepo, aiProvider) {
    this.requirementRepo = requirementRepo;
    this.findingRepo = findingRepo;
    this.clarificationRepo = clarificationRepo;
    this.aiProvider = aiProvider;
  }

  /**
   * Identifies architecture implications
   */
  async identifyImplications(projectId, workspaceId) {
    const requirements = await this.requirementRepo.find({ projectId, workspaceId });
    // Only analyze CONFIRMED or REFINED requirements
    const readyReqs = requirements.filter(r =>
        r.status === 'CONFIRMED' || r.status === 'REFINED' || r.status === 'ARCHITECTURE_READY'
    );

    if (readyReqs.length === 0) return [];

    try {
      const implications = await this.aiProvider.identifyArchitectureImplications(readyReqs);

      for (const impl of implications) {
         if (impl.requirementId) {
            await this.requirementRepo.update(impl.requirementId, {
                architectureRelevance: impl.implication
            });
         }
      }
      return implications;
    } catch (err) {
      throw AppError.internal('AI Provider failed to identify implications: ' + err.message);
    }
  }

  /**
   * Generates the final Architecture-Ready Requirements Contract
   */
  async generateContract(projectId, workspaceId) {
    const requirements = await this.requirementRepo.find({ projectId, workspaceId });
    const findings = await this.findingRepo.find({ projectId, workspaceId });
    const clarifications = await this.clarificationRepo.find({ projectId, workspaceId });

    // Transition valid requirements to ARCHITECTURE_READY
    for (const req of requirements) {
        if (req.status === 'CONFIRMED' || req.status === 'REFINED') {
            await this.requirementRepo.update(req.id, { status: 'ARCHITECTURE_READY' });
            req.status = 'ARCHITECTURE_READY'; // Update local state for contract
        }
    }

    const readyReqs = requirements.filter(r => r.status === 'ARCHITECTURE_READY');
    const unresolvedReqs = requirements.filter(r => r.status !== 'ARCHITECTURE_READY');
    const openClarifications = clarifications.filter(c => c.status === 'OPEN');

    // Grouping for contract
    const goals = readyReqs.filter(r => r.type === 'GOAL');
    const functional = readyReqs.filter(r => r.type === 'FUNCTIONAL');
    const nonFunctional = readyReqs.filter(r => r.type === 'NON_FUNCTIONAL');
    const constraints = readyReqs.filter(r => r.type === 'CONSTRAINT');
    const assumptions = readyReqs.filter(r => r.type === 'ASSUMPTION');
    const dependencies = readyReqs.filter(r => r.type === 'DEPENDENCY');
    const risks = readyReqs.filter(r => r.type === 'RISK');

    // Return the Phase 3 handoff representation
    return {
      projectId,
      workspaceId,
      metadata: {
        generatedAt: new Date().toISOString(),
        totalRequirements: requirements.length,
        readyRequirements: readyReqs.length,
        unresolvedRequirements: unresolvedReqs.length,
        openClarifications: openClarifications.length
      },
      contract: {
        goals,
        functional,
        nonFunctional,
        constraints,
        assumptions,
        dependencies,
        risks,
        unresolvedItems: unresolvedReqs,
        openQuestions: openClarifications
      }
    };
  }
}

module.exports = ArchitectureReadinessService;