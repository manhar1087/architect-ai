const AppError = require('../errors/AppError');

/**
 * AI Provider Interface
 * Abstract base class to enforce provider independence and safe error handling.
 */
class AIProvider {
  /**
   * Analyze raw text to identify goals, functional, non-functional requirements, etc.
   * @param {string} text Raw requirement input
   * @returns {Promise<Array<Object>>} Array of structured requirements
   */
  async structureRequirements(text) {
    throw AppError.internal('structureRequirements not implemented');
  }

  /**
   * Analyze structured requirements for ambiguities, conflicts, or gaps.
   * @param {Array<Object>} requirements
   * @returns {Promise<Array<Object>>} Array of findings (ambiguities, gaps, etc)
   */
  async analyzeRequirements(requirements) {
    throw AppError.internal('analyzeRequirements not implemented');
  }

  /**
   * Generates clarification questions based on findings.
   * @param {Array<Object>} findings
   * @returns {Promise<Array<Object>>} Array of clarification questions
   */
  async generateClarifications(findings) {
     throw AppError.internal('generateClarifications not implemented');
  }

  /**
   * Identifies architecture implications based on confirmed requirements.
   * @param {Array<Object>} requirements
   * @returns {Promise<Array<Object>>} Array of architecture implications
   */
  async identifyArchitectureImplications(requirements) {
     throw AppError.internal('identifyArchitectureImplications not implemented');
  }
}

module.exports = AIProvider;