const { Requirement } = require('../domain/requirement');
const AppError = require('../errors/AppError');

class RequirementService {
  constructor(requirementRepo, findingRepo, clarificationRepo, traceabilityRepo, aiProvider) {
    this.requirementRepo = requirementRepo;
    this.findingRepo = findingRepo;
    this.clarificationRepo = clarificationRepo;
    this.traceabilityRepo = traceabilityRepo;
    this.aiProvider = aiProvider;
  }

  /**
   * Ingests a new raw requirement, preserving original input
   */
  async ingest(projectId, workspaceId, text, source = null) {
    if (!projectId || !workspaceId || !text) {
      throw AppError.validation('Project, workspace, and text are required for ingestion.');
    }

    const requirement = new Requirement({
      projectId,
      workspaceId,
      originalInput: text,
      source
    });

    return this.requirementRepo.create(requirement.toJSON());
  }

  /**
   * Structures/Classifies a requirement using AI
   */
  async structure(id) {
    const requirementModel = await this.requirementRepo.findById(id);
    if (!requirementModel) {
      throw AppError.notFound('Requirement not found');
    }

    if (requirementModel.status !== 'ORIGINAL_INPUT' && requirementModel.status !== 'EXTRACTED') {
      throw AppError.validation('Requirement must be in ORIGINAL_INPUT or EXTRACTED state to structure.');
    }

    // Call AI provider to extract parts and structure
    try {
      const structures = await this.aiProvider.structureRequirements(requirementModel.originalInput);

      // Update main requirement or create derived ones if split
      const updatedReqs = [];
      for (const st of structures) {
        // If it's a 1:1, we just update the existing one
        const updates = {
          text: st.text,
          type: st.type,
          isAiGenerated: st.isAiGenerated,
          status: 'STRUCTURED'
        };
        const updated = await this.requirementRepo.update(id, updates);

        // Preserve traceability of modification
        await this.traceabilityRepo.create({
            sourceId: id,
            targetId: updated.id,
            relationType: 'STRUCTURED_FROM'
        });

        updatedReqs.push(updated);
      }
      return updatedReqs;

    } catch (err) {
      // Safely represent provider failure
      // Requirement remains in original state without being lost
      throw AppError.internal('AI Provider failed to structure requirement: ' + err.message);
    }
  }

  /**
   * Deterministically and AI-based Issue Detection
   */
  async detectIssues(projectId, workspaceId) {
    const requirements = await this.requirementRepo.find({ projectId, workspaceId });
    if (!requirements || requirements.length === 0) return [];

    // Filter to STRUCTURED requirements for analysis
    const structuredReqs = requirements.filter(r => r.status === 'STRUCTURED');

    // Deterministic checks (e.g. gaps)
    const findings = [];
    const hasGoals = structuredReqs.some(r => r.type === 'GOAL');
    if (!hasGoals) {
      const gapFinding = await this.findingRepo.create({
        projectId,
        workspaceId,
        type: 'GAP',
        message: 'No project goals have been defined.'
      });
      findings.push(gapFinding);
    }

    try {
      // AI-based checks (ambiguity, conflicts, assumptions)
      const aiFindings = await this.aiProvider.analyzeRequirements(structuredReqs);

      for (const findingData of aiFindings) {
        const finding = await this.findingRepo.create({
          projectId,
          workspaceId,
          requirementId: findingData.requirementId,
          type: findingData.type,
          message: findingData.message
        });
        findings.push(finding);

        // Update requirement status if it has specific issues
        if (finding.requirementId) {
            await this.requirementRepo.update(finding.requirementId, { status: 'ISSUES_IDENTIFIED' });
        }
      }

      return findings;
    } catch (err) {
      throw AppError.internal('AI Provider failed to analyze requirements: ' + err.message);
    }
  }

  /**
   * Generates clarification questions for unresolved findings
   */
  async generateClarifications(projectId, workspaceId) {
    const findings = await this.findingRepo.find({ projectId, workspaceId });
    // Filter to findings that don't already have clarifications
    const allClarifications = await this.clarificationRepo.find({ projectId, workspaceId });

    const unclarifiedFindings = findings.filter(f =>
       !allClarifications.some(c => c.findingId === f.id)
    );

    if (unclarifiedFindings.length === 0) return [];

    try {
      const generated = await this.aiProvider.generateClarifications(unclarifiedFindings);

      const clarifications = [];
      for (const qData of generated) {
         const clarification = await this.clarificationRepo.create({
            projectId,
            workspaceId,
            findingId: qData.findingId,
            requirementId: qData.requirementId,
            question: qData.question
         });
         clarifications.push(clarification);

         if (qData.requirementId) {
             await this.requirementRepo.update(qData.requirementId, { status: 'CLARIFICATION_REQUIRED' });
         }
      }
      return clarifications;
    } catch (err) {
      throw AppError.internal('AI Provider failed to generate clarifications: ' + err.message);
    }
  }

  /**
   * Refines a requirement based on a clarification response
   */
  async refineRequirement(requirementId, clarificationId, newText, isUserConfirmed = true) {
     const requirement = await this.requirementRepo.findById(requirementId);
     if (!requirement) throw AppError.notFound('Requirement not found');

     const clarification = await this.clarificationRepo.findById(clarificationId);
     if (!clarification) throw AppError.notFound('Clarification not found');

     // Update clarification
     await this.clarificationRepo.update(clarificationId, {
       status: 'RESOLVED',
       response: newText
     });

     // Preserve history
     await this.traceabilityRepo.create({
         sourceId: clarificationId,
         targetId: requirementId,
         relationType: 'CLARIFIES'
     });

     // Refine requirement
     const updated = await this.requirementRepo.update(requirementId, {
         text: newText,
         status: isUserConfirmed ? 'REFINED' : 'USER_REVIEW',
         isUserConfirmed: isUserConfirmed
     });

     return updated;
  }
}

module.exports = RequirementService;